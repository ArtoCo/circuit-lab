#define F_CPU 16000000UL
#include <avr/io.h>
#include <avr/sleep.h>
#include <util/delay.h>
#include <stdint.h>
static uint8_t wait_twi(void){uint16_t timeout=65535;while(!(TWCR&_BV(TWINT))&&--timeout);return timeout!=0;}
static uint8_t start(uint8_t address){TWCR=_BV(TWINT)|_BV(TWSTA)|_BV(TWEN);if(!wait_twi())return 0;TWDR=address;TWCR=_BV(TWINT)|_BV(TWEN);if(!wait_twi())return 0;return (TWSR&0xf8)==((address&1)?0x40:0x18);}
static uint8_t send(uint8_t b){TWDR=b;TWCR=_BV(TWINT)|_BV(TWEN);return wait_twi()&&(TWSR&0xf8)==0x28;}
static uint8_t read_byte(uint8_t ack){TWCR=_BV(TWINT)|_BV(TWEN)|(ack?_BV(TWEA):0);wait_twi();return TWDR;}
static void stop(void){TWCR=_BV(TWINT)|_BV(TWEN)|_BV(TWSTO);while(TWCR&_BV(TWSTO));}
static uint8_t gpio(uint8_t reg,uint8_t data){uint8_t ok=start(0x40)&&send(reg)&&send(data);stop();return ok;}
int main(void){DDRB|=_BV(5);PORTB&=~_BV(5);TWSR=0;TWBR=72;TWCR=_BV(TWEN);_delay_ms(2);
 uint8_t ok=gpio(0x00,0xfe)&&gpio(0x14,0x01);
 ok=ok&&start(0xa0)&&send(0x12)&&send(0x34)&&send(0xa5)&&send(0x5a);stop();
 _delay_ms(6);
 ok=ok&&start(0xa0)&&send(0x12)&&send(0x34)&&start(0xa1);
 uint8_t first=read_byte(1),second=read_byte(0);stop();
 ok=ok&&first==0xa5&&second==0x5a;
 ok=ok&&start(0x40)&&send(0x12)&&start(0x41);uint8_t pins=read_byte(0);stop();ok=ok&&(pins&1);
 if(ok)PORTB|=_BV(5);else gpio(0x14,0);
 set_sleep_mode(SLEEP_MODE_IDLE);sleep_enable();for(;;)sleep_cpu();
}
