// Classic ESP32 / Xtensa LX6, ESP32-DevKitC V4.
// GPIO4 edges interrupt the CPU and are mirrored to GPIO2. Wire a pull-up/button
// on GPIO4 and a resistor/LED on GPIO2. I/O is 3.3 V, never 5 V.
#include <stdint.h>
#define REG(a) (*(volatile uint32_t*)(a))
void main(void){for(unsigned i=0;i<2;i++){unsigned base=i?0x3ff60000:0x3ff5f000;REG(base+0x64)=0x50d83aa1;REG(base+0x48)=0;}REG(0x3ff480a4)=0x50d83aa1;REG(0x3ff4808c)=0;
REG(0x3ff49040)=(2u<<12)|(1u<<9);REG(0x3ff49048)=(2u<<12)|(1u<<9);REG(0x3ff44538)=256;REG(0x3ff44024)=4;
if(REG(0x3ff4403c)&16)REG(0x3ff44008)=4;else REG(0x3ff4400c)=4;
extern const unsigned char _vectors[];uint32_t vectors=(uint32_t)_vectors,interrupts=1u<<19;
__asm volatile("wsr %0, vecbase\nrsync"::"a"(vectors));
REG(0x3ff0015c)=19; // GPIO interrupt source -> CPU interrupt 19, level 2.
REG(0x3ff44098)=(3u<<7)|(1u<<13); // GPIO4 any edge, PRO CPU interrupt enabled.
REG(0x3ff4404c)=16;
__asm volatile("wsr %0, intenable\nrsync"::"a"(interrupts));
while(1)__asm volatile("waiti 0");}
