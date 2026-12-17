#include "pico/stdlib.h"
#include "hardware/adc.h"
static bool tick(struct repeating_timer *t){(void)t;gpio_xor_mask(1u<<25);adc_select_input(0);gpio_put(22,adc_read()>=2048);return true;}
static void button(uint gpio,uint32_t events){(void)gpio;(void)events;gpio_put(1,!gpio_get(0));}
int main(void){gpio_init(25);gpio_set_dir(25,GPIO_OUT);gpio_init(1);gpio_set_dir(1,GPIO_OUT);gpio_init(22);gpio_set_dir(22,GPIO_OUT);gpio_init(0);gpio_pull_up(0);gpio_set_irq_enabled_with_callback(0,GPIO_IRQ_EDGE_FALL|GPIO_IRQ_EDGE_RISE,true,button);adc_init();adc_gpio_init(26);struct repeating_timer timer;add_repeating_timer_ms(-250,tick,0,&timer);button(0,0);while(1)__asm volatile ("wfi");}
