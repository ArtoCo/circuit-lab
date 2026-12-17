/* Uno R3 / ATmega328P, 16 MHz. Red -> green -> yellow, one second per tick. */
#include <avr/io.h>
#include <avr/interrupt.h>
#include <avr/sleep.h>
#include <stdint.h>
volatile uint8_t phaseSeconds[3] = {15,15,3};
volatile uint8_t trafficPhase = 0;
volatile uint8_t secondsRemaining = 15;
volatile uint8_t displayDirty = 1;
static void updateOutputs(void) {
  uint8_t ones=secondsRemaining%10, tens=secondsRemaining/10;
  PORTD=(PORTD&3)|((ones&15)<<2)|((tens&3)<<6);
  PORTB=(PORTB&0xe0)|((tens>>2)&3)|((trafficPhase==0)<<2)|((trafficPhase==2)<<3)|((trafficPhase==1)<<4);
}
ISR(TIMER1_COMPA_vect) {
  if(secondsRemaining>1) --secondsRemaining;
  else {trafficPhase=(trafficPhase+1)%3;secondsRemaining=phaseSeconds[trafficPhase];}
  displayDirty=1;
}
int main(void) {
  DDRD|=0xfc;DDRB|=0x1f;
  TCCR1A=0;TCCR1B=(1<<WGM12)|(1<<CS12)|(1<<CS10);
  OCR1A=15624;TIMSK1=(1<<OCIE1A);
  set_sleep_mode(SLEEP_MODE_IDLE);sleep_enable();sei();
  for(;;) {
    cli();
    if(displayDirty){displayDirty=0;updateOutputs();}
    sei();sleep_cpu();
  }
}
