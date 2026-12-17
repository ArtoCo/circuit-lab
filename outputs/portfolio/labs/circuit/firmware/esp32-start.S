.section .entry,"ax"
.global _start
_start:
  movi a1, 0x3ffbfc00
  call0 main
1: j 1b
