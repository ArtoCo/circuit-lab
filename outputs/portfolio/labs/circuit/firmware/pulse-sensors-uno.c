#define F_CPU 16000000UL
#include <avr/io.h>
#include <avr/sleep.h>
#include <util/delay.h>
#include <stdint.h>
static uint8_t wait_level(uint8_t mask,uint8_t high){uint16_t start=TCNT1;while(!!(PIND&mask)!=high)if((uint16_t)(TCNT1-start)>60000)return 0;return 1;}
static uint16_t pulse(uint8_t mask,uint8_t high){if(!wait_level(mask,high))return 0;uint16_t start=TCNT1;if(!wait_level(mask,!high))return 0;return (uint16_t)(TCNT1-start);}
int main(void){DDRB=_BV(0)|_BV(1);PORTB=0;TCCR1A=0;TCCR1B=_BV(CS11);DDRD=_BV(4);PORTD=_BV(2)|_BV(3);_delay_us(10);PORTD|=_BV(4);_delay_us(12);PORTD&=~_BV(4);uint16_t echo=pulse(_BV(2),1);if(echo>11000&&echo<13000)PORTB|=_BV(0);
 uint16_t leader=pulse(_BV(3),0),space=pulse(_BV(3),1);uint8_t ok=leader>17000&&leader<19000&&space>8000&&space<10000,data[4]={0,0,0,0};for(uint8_t i=0;i<32;i++){uint16_t mark=pulse(_BV(3),0),width=pulse(_BV(3),1);if(mark<800||mark>1500||width<800||width>3800)ok=0;if(width>2000)data[i/8]|=1<<(i%8);}if(ok&&data[0]==0&&data[1]==255&&data[2]==18&&data[3]==237)PORTB|=_BV(1);set_sleep_mode(SLEEP_MODE_IDLE);sleep_enable();for(;;)sleep_cpu();
}
