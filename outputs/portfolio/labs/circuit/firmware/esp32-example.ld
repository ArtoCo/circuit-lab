ENTRY(_start)
MEMORY { IRAM (rx) : ORIGIN = 0x40080000, LENGTH = 128K
         DRAM (rw) : ORIGIN = 0x3ffb0000, LENGTH = 128K }
SECTIONS { .vectors : { KEEP(*(.vectors)) } >IRAM .text : { *(.literal*) *(.entry.literal*) *(.text.*.literal*) *(.entry) *(.text*) *(.rodata*) } >IRAM .data : { *(.data*) } >DRAM .bss : { *(.bss*) *(COMMON) } >DRAM /DISCARD/ : { *(.comment*) *(.xtensa.info*) } }
