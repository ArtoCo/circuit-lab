// ATmega328P, 16 MHz. Real hardware TWI and SPI test.
// EEPROM SDA/SCL cross a BOB-12009 (Uno 5 V to 3.3 V).
// MCP3008 DIN/CLK/DOUT cross three SN74LVC1T45 translators.
// PB0 indicates EEPROM success; PB1 indicates ADC success.
#define F_CPU 16000000UL
#include <avr/io.h>
#include <util/delay.h>
#include <stdint.h>
static uint8_t twi(uint8_t value,uint8_t flags){TWDR=value;TWCR=_BV(TWINT)|_BV(TWEN)|flags;while(!(TWCR&_BV(TWINT)));return TWDR;}
static void start(uint8_t address){twi(0,_BV(TWSTA));twi(address,0);}
static void stop(void){TWCR=_BV(TWINT)|_BV(TWEN)|_BV(TWSTO);while(TWCR&_BV(TWSTO));}
static uint8_t spi(uint8_t b){SPDR=b;while(!(SPSR&_BV(SPIF)));return SPDR;}
int main(void){DDRB=_BV(PB0)|_BV(PB1)|_BV(PB2)|_BV(PB3)|_BV(PB5);PORTB=_BV(PB2);TWBR=72;TWSR=0;SPCR=_BV(SPE)|_BV(MSTR)|_BV(SPR0);
_delay_ms(5);start(0xa0);twi(0x12,0);twi(0x34,0);twi(0xa5,0);twi(0x5a,0);stop();_delay_ms(6);start(0xa0);twi(0x12,0);twi(0x34,0);start(0xa1);uint8_t a=twi(0,_BV(TWEA)),b=twi(0,0);stop();if(a==0xa5&&b==0x5a)PORTB|=_BV(PB0);
PORTB&=~_BV(PB2);spi(1);uint16_t code=(spi(0x80)&3)<<8;code|=spi(0);PORTB|=_BV(PB2);if(code>=511&&code<=512)PORTB|=_BV(PB1);while(1){} }
