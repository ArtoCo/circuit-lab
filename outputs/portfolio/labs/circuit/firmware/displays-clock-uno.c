// Uno 16 MHz: MAX7219 on D10/D11/D13, two WS2812B on D2,
// DS3231 on A4/A5 with 4.7 k pull-ups. D5 = RTC readback OK.
#define F_CPU 16000000UL
#include <avr/io.h>
#include <util/delay.h>
#include <stdint.h>
static uint8_t spi(uint8_t b){SPDR=b;while(!(SPSR&_BV(SPIF)));return SPDR;}
static void max(uint8_t address,uint8_t data){PORTB&=~_BV(PB2);spi(address);spi(data);PORTB|=_BV(PB2);}
static uint8_t twi(uint8_t b,uint8_t flags){TWDR=b;TWCR=_BV(TWINT)|_BV(TWEN)|flags;while(!(TWCR&_BV(TWINT)));return TWDR;}
static void start(uint8_t address){twi(0,_BV(TWSTA));twi(address,0);}
static void stop(void){TWCR=_BV(TWINT)|_BV(TWEN)|_BV(TWSTO);while(TWCR&_BV(TWSTO));}
// The demo unrolls its fixed GRB frame to keep every bit exactly 20 CPU cycles.
// 0: 6 cycles HIGH / 14 LOW. 1: 12 cycles HIGH / 8 LOW.
#define ZERO "out %[port],%[hi]\n\t.rept 5\n\tnop\n\t.endr\n\tout %[port],%[lo]\n\t.rept 13\n\tnop\n\t.endr\n\t"
#define ONE "out %[port],%[hi]\n\t.rept 11\n\tnop\n\t.endr\n\tout %[port],%[lo]\n\t.rept 7\n\tnop\n\t.endr\n\t"
#define B00 ZERO ZERO ZERO ZERO ZERO ZERO ZERO ZERO
#define BFF ONE ONE ONE ONE ONE ONE ONE ONE
#define B40 ZERO ONE ZERO ZERO ZERO ZERO ZERO ZERO
#define B14 ZERO ZERO ZERO ONE ZERO ONE ZERO ZERO
#define B28 ZERO ZERO ONE ZERO ONE ZERO ZERO ZERO
#define BC8 ONE ONE ZERO ZERO ONE ZERO ZERO ZERO
int main(void){DDRB=_BV(PB2)|_BV(PB3)|_BV(PB5);PORTB=_BV(PB2);DDRD=_BV(PD2)|_BV(PD5)|_BV(PD6);SPCR=_BV(SPE)|_BV(MSTR)|_BV(SPR0);TWBR=72;TWSR=0;
max(15,0);max(12,0);max(9,15);max(10,15);max(11,3);max(1,1);max(2,2);max(3,3);max(4,4);max(12,1);
_delay_us(80);asm volatile(B00 BFF B40 B14 B28 BC8::[port]"I"(_SFR_IO_ADDR(PORTD)),[hi]"r"((uint8_t)_BV(PD2)),[lo]"r"((uint8_t)0));_delay_us(80);PORTD|=_BV(PD6);
start(0xd0);twi(0,0);const uint8_t date[]={0x59,0x59,0x23,3,0x28,2,0x24};for(uint8_t i=0;i<7;i++)twi(date[i],0);stop();start(0xd0);twi(0,0);start(0xd1);uint8_t sec=twi(0,_BV(TWEA)),minute=twi(0,_BV(TWEA)),hour=twi(0,0);stop();if(sec==0x59&&minute==0x59&&hour==0x23)PORTD|=_BV(PD5);while(1){} }
