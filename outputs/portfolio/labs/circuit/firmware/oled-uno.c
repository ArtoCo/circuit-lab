/* SSD1306 / Adafruit PID 326 on Uno A4 SDA, A5 SCL, 5V VIN, GND.
 * Uses the ATmega328P hardware TWI peripheral at 100 kHz, address 0x3D.
 * No graphics or bus behavior is supplied by the lab UI. */
#define F_CPU 16000000UL
#include <avr/io.h>
#include <avr/pgmspace.h>
#include <avr/sleep.h>
#include <stdint.h>
static void wait_twi(void){while(!(TWCR&_BV(TWINT))){} }
static uint8_t send(uint8_t b){TWDR=b;TWCR=_BV(TWINT)|_BV(TWEN);wait_twi();return TWSR&0xf8;}
static void start(void){TWCR=_BV(TWINT)|_BV(TWSTA)|_BV(TWEN);wait_twi();if(send(0x3D<<1)!=0x18){PORTB|=_BV(PB5);for(;;){}}}
static void stop(void){TWCR=_BV(TWINT)|_BV(TWSTO)|_BV(TWEN);while(TWCR&_BV(TWSTO)){} }
static void commands(const uint8_t *bytes,uint8_t n){start();send(0);for(uint8_t i=0;i<n;i++)send(bytes[i]);stop();}
static const uint8_t letters[][5] PROGMEM={
 {0x7f,0x49,0x49,0x49,0x36}, /* B */
 {0x7f,0x40,0x40,0x40,0x40}, /* L */
 {0x3f,0x40,0x40,0x40,0x3f}, /* U */
 {0x7f,0x49,0x49,0x49,0x41}, /* E */
 {0x7f,0x09,0x09,0x09,0x06}, /* P */
 {0x7f,0x09,0x19,0x29,0x46}, /* R */
 {0x00,0x41,0x7f,0x41,0x00}, /* I */
 {0x7f,0x02,0x04,0x08,0x7f}, /* N */
 {0x01,0x01,0x7f,0x01,0x01}, /* T */
 {0x7e,0x11,0x11,0x11,0x7e}, /* A */
 {0,0,0,0,0} /* space */
};
int main(void){
 DDRB|=_BV(PB5);PORTB&=~_BV(PB5);TWBR=72;TWSR=0;
 const uint8_t init[]={0xAE,0xD5,0x80,0xA8,0x3F,0xD3,0,0x40,0x8D,0x14,0x20,0,0xA1,0xC8,0xDA,0x12,0x81,0xCF,0xD9,0xF1,0xDB,0x40,0xA4,0xA6,0xAF,0x21,0,127,0x22,0,7};commands(init,sizeof(init));
 start();send(0x40);for(uint16_t i=0;i<1024;i++){uint8_t page=i/128,x=i%128;send(page==0||page==7?0xff:x==0||x==127?0xff:0);}stop();
 const uint8_t position[]={0x21,12,115,0x22,2,3};commands(position,sizeof(position));
 const uint8_t message[]={0,1,2,3,4,5,6,7,8,10,1,9,0};
 start();send(0x40);for(uint8_t c=0;c<sizeof(message);c++){for(uint8_t col=0;col<5;col++)send(pgm_read_byte(&letters[message[c]][col]));send(0);send(0);}stop();
 set_sleep_mode(SLEEP_MODE_IDLE);for(;;){sleep_mode();}
}
