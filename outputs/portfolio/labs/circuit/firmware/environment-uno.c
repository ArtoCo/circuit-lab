#define F_CPU 16000000UL
#include <avr/io.h>
#include <avr/sleep.h>
#include <util/delay.h>
#include <stdint.h>
static uint8_t wait_twi(void){uint16_t n=65535;while(!(TWCR&_BV(TWINT))&&--n);return n!=0;}
static uint8_t start(uint8_t address){TWCR=_BV(TWINT)|_BV(TWSTA)|_BV(TWEN);if(!wait_twi())return 0;TWDR=address;TWCR=_BV(TWINT)|_BV(TWEN);if(!wait_twi())return 0;return (TWSR&0xf8)==((address&1)?0x40:0x18);}
static uint8_t send(uint8_t b){TWDR=b;TWCR=_BV(TWINT)|_BV(TWEN);return wait_twi()&&(TWSR&0xf8)==0x28;}
static uint8_t read_byte(uint8_t ack){TWCR=_BV(TWINT)|_BV(TWEN)|(ack?_BV(TWEA):0);wait_twi();return TWDR;}
static void stop(void){TWCR=_BV(TWINT)|_BV(TWEN)|_BV(TWSTO);while(TWCR&_BV(TWSTO));}
static uint8_t spi(uint8_t b){SPDR=b;while(!(SPSR&_BV(SPIF)));return SPDR;}
static uint8_t crc(uint8_t a,uint8_t b){uint8_t c=255;for(uint8_t i=0;i<2;i++){c^=i?b:a;for(uint8_t j=0;j<8;j++)c=(c<<1)^((c&128)?0x31:0);}return c;}
static void bme_write(uint8_t reg,uint8_t b){PORTB&=~_BV(2);spi(reg&0x7f);spi(b);PORTB|=_BV(2);}
int main(void){DDRB=_BV(1)|_BV(2)|_BV(3)|_BV(5);PORTB=_BV(2);SPCR=_BV(SPE)|_BV(MSTR)|_BV(SPR0);TWSR=0;TWBR=72;TWCR=_BV(TWEN);_delay_ms(3);
 uint8_t ok=start(0x88)&&send(0xfd);stop();_delay_ms(10);
 ok=ok&&start(0x89);uint8_t s[6];for(uint8_t i=0;i<6;i++)s[i]=read_byte(i<5);stop();
 ok=ok&&crc(s[0],s[1])==s[2]&&crc(s[3],s[4])==s[5];
 ok=ok&&start(0xc0)&&send(0x08)&&send(0x00);stop();
 PORTB&=~_BV(2);spi(0xd0);uint8_t id=spi(0);PORTB|=_BV(2);ok=ok&&id==0x60;
 bme_write(0xf2,1);bme_write(0xf4,0x25);_delay_ms(11);
 PORTB&=~_BV(2);spi(0xf7);uint8_t data[8];for(uint8_t i=0;i<8;i++)data[i]=spi(0);PORTB|=_BV(2);
 ok=ok&&(data[0]!=0x80||data[1]!=0)&&(data[3]!=0x80||data[4]!=0)&&(data[6]!=0x80||data[7]!=0);
 if(ok)PORTB|=_BV(1);set_sleep_mode(SLEEP_MODE_IDLE);sleep_enable();for(;;)sleep_cpu();
}
