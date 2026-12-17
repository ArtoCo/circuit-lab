#define F_CPU 16000000UL
#include <avr/io.h>
#include <avr/sleep.h>
#include <util/delay.h>
#include <stdint.h>
static void low(uint8_t bit){PORTD&=~bit;DDRD|=bit;}
static void release(uint8_t bit){DDRD&=~bit;PORTD|=bit;}
static uint8_t reset(void){low(_BV(2));_delay_us(500);release(_BV(2));_delay_us(70);uint8_t present=!(PIND&_BV(2));_delay_us(410);return present;}
static void write_bit(uint8_t bit){low(_BV(2));if(bit){_delay_us(6);release(_BV(2));_delay_us(64);}else{_delay_us(60);release(_BV(2));_delay_us(10);}}
static uint8_t read_bit(void){low(_BV(2));_delay_us(6);release(_BV(2));_delay_us(9);uint8_t bit=!!(PIND&_BV(2));_delay_us(55);return bit;}
static void write(uint8_t byte){for(uint8_t i=0;i<8;i++)write_bit((byte>>i)&1);}
static uint8_t read(void){uint8_t b=0;for(uint8_t i=0;i<8;i++)b|=read_bit()<<i;return b;}
static uint8_t crc8(uint8_t *bytes,uint8_t size){uint8_t crc=0;for(uint8_t i=0;i<size;i++){uint8_t b=bytes[i];for(uint8_t j=0;j<8;j++){uint8_t mix=(crc^b)&1;crc>>=1;if(mix)crc^=0x8c;b>>=1;}}return crc;}
static uint8_t wait_level(uint8_t bit,uint8_t high){uint16_t start=TCNT1;while(!!(PIND&bit)!=high)if((uint16_t)(TCNT1-start)>2000)return 0;return 1;}
static uint16_t pulse(uint8_t bit,uint8_t high){if(!wait_level(bit,high))return 0;uint16_t start=TCNT1;if(!wait_level(bit,!high))return 0;return TCNT1-start;}
int main(void){DDRB=_BV(0)|_BV(1);PORTB=0;TCCR1B=_BV(CS11);release(_BV(2));release(_BV(3));uint8_t ok=reset();write(0x33);uint8_t rom[8];for(uint8_t i=0;i<8;i++)rom[i]=read();ok=ok&&rom[0]==0x28&&crc8(rom,8)==0;ok=ok&&reset();write(0xcc);write(0x4e);write(30);write(10);write(0x1f);ok=ok&&reset();write(0xcc);write(0x44);_delay_ms(100);ok=ok&&reset();write(0xcc);write(0xbe);uint8_t pad[9];for(uint8_t i=0;i<9;i++)pad[i]=read();if(ok&&crc8(pad,9)==0&&pad[0]==0x90&&pad[1]==1&&pad[4]==0x1f)PORTB|=_BV(0);
 _delay_ms(2000);low(_BV(3));_delay_ms(1);release(_BV(3));uint16_t response=pulse(_BV(3),0),response_high=pulse(_BV(3),1);ok=response>140&&response<180&&response_high>140&&response_high<180;uint8_t data[5]={0,0,0,0,0};for(uint8_t i=0;i<40;i++){uint16_t mark=pulse(_BV(3),0),space=pulse(_BV(3),1);if(mark<80||mark>120||space<35||space>160)ok=0;if(space>100)data[i/8]|=1<<(7-i%8);}if(ok&&data[0]==2&&data[1]==100&&data[2]==128&&data[3]==105&&data[4]==(uint8_t)(data[0]+data[1]+data[2]+data[3]))PORTB|=_BV(1);set_sleep_mode(SLEEP_MODE_IDLE);sleep_enable();for(;;)sleep_cpu();
}
