// ATtiny85, factory CKDIV8 fuse: 1 MHz from the internal 8 MHz RC oscillator.
// PB0: Timer0 interrupt blink. PB1: EEPROM readback indicator.
// PB2 / ADC1: analog input. PB3: HIGH above half VCC. PB4: Timer1 PWM.
#define F_CPU 1000000UL
#include <avr/io.h>
#include <avr/interrupt.h>
#include <avr/eeprom.h>
static volatile uint8_t ticks;
ISR(TIMER0_COMPA_vect){if(++ticks==16){PORTB^=_BV(PB0);ticks=0;}}
int main(void){DDRB=_BV(PB0)|_BV(PB1)|_BV(PB3)|_BV(PB4);TCCR0A=_BV(WGM01);TCCR0B=_BV(CS01)|_BV(CS00);OCR0A=124;TIMSK|=_BV(OCIE0A);
OCR1C=31;OCR1B=15;GTCCR=_BV(PWM1B)|_BV(COM1B1);TCCR1=_BV(CS13);ADMUX=1;ADCSRA=_BV(ADEN)|_BV(ADPS1)|_BV(ADPS0);sei();eeprom_write_byte((uint8_t*)0,0xa5);if(eeprom_read_byte((uint8_t*)0)==0xa5)PORTB|=_BV(PB1);
while(1){ADCSRA|=_BV(ADSC);while(ADCSRA&_BV(ADSC));if(ADC>=512)PORTB|=_BV(PB3);else PORTB&=~_BV(PB3);}}
