.section .vectors,"ax"
.global _vectors
.p2align 10
_vectors:
.space 0x180
j _gpio_isr
.org 0x400
.section .text.gpio_isr,"ax"
_gpio_isr:
// Level 2 interrupt vector. Preserve the registers this handler uses.
addi a1,a1,-16
s32i a2,a1,0
s32i a3,a1,4
movi a2,0x3ff4403c
l32i a3,a2,0
bbci a3,4,1f
movi a2,0x3ff44008
movi a3,4
s32i a3,a2,0
j 2f
1:
movi a2,0x3ff4400c
movi a3,4
s32i a3,a2,0
2:
movi a2,0x3ff4404c
movi a3,16
s32i a3,a2,0
l32i a3,a1,4
l32i a2,a1,0
addi a1,a1,16
rfi 2
