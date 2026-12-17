# Circuit Lab

Browser-only circuit workbench linked from its static showcase card after the painting arm. The portfolio loads no circuit iframe or simulator; visitors open /labs/circuit/ with the Open Circuit Lab link. It uses the same saved circuits and full tools as /labs/circuit/. embedded.js reports the natural content height so the portfolio scrolls as one page. In the embedded canvas, wheel zoom activates after focus or with Ctrl/Command, preserving ordinary portfolio scrolling.

The readable circuit-lab.js contains the catalog, digital models, supply contract, educational electrical solver, geometry, canvas renderer, and editing UI. circuit-lab.css is scoped to the workbench. No build or runtime dependency is required. icons.svg contains the used Lucide 0.468.0 icons, with its ISC license in LUCIDE-LICENSE.txt.

Circuits save to the versioned ac.circuit-lab.project.v1 localStorage key. Saved user circuits reload with power off. Fresh visitors open the running Uno traffic example. Project JSON includes the complete scene and custom truth table data. JSON import and restore use the same scene boundary checks; zero-component scenes are valid. Storage failure is reported with a portable export fallback.

185 of 211 catalog ICs have active logic or timer models. Reference-only devices cannot receive a verification pass. Analog behavior is an educational approximation, with no propagation-delay or thermal model.

Breadboard pitch is 2.54 mm. Leads, clip connectivity, occupancy checks and exact wire endpoints share one contact model. The default long board has 830 contacts. Power requires the supply positive and return terminals to be connected. Solid wires lie flat with orthogonal bends; an occupied selected hole is rejected without moving the endpoint.

After changing the homepage entry styles, run node scripts/build-styles.cjs from the portfolio root. Keep the generated site.css version and index.html together. The circuit page uses independently versioned CSS and JS URLs.

## Uno traffic example

The default uses an Uno, two CD4511 common-cathode display drivers, two seven-segment digits, three LEDs and a resistor for each light/segment. Red runs 15 seconds, green 15 seconds and yellow 3 seconds, counting down to 01. The Uno executes the supplied ATmega328P firmware at 16 MHz through AVR8js. Its GPIO pins feed the actual nodal circuit, so a missing supply, broken wire, changed resistor or decoder input changes the measured output. The phase strip uses measured LED currents. Program & pin map provides editable 1–99 second timings, source/HEX downloads and custom Intel HEX loading.

Use Move breadboards in the left canvas tools, then drag a board. Its seated parts and wire tips move together on the 2.54 mm pitch. Wire ends attached to external devices stay at their sockets. Arrow keys move the selected board one pitch; Shift moves five. Escape cancels a drag; Undo restores it. Existing circuits remain saved.

Uno geometry uses the official R3 through-hole CAD header positions, including the 4.064 mm bank gap. Power the 5V header from regulated 4.5–5.5 V and connect GND. RESET is active low. The modeled 3V3 regulator has a 50 mA output limit. VIN regulation, USB power switching, USB programming, thermal effects and propagation delays are not modeled. GPIO uses a 25 Ω output approximation with a 20 mA operating-current warning and 30 kΩ pull-ups. Unsupported catalog and protocol devices remain explicitly Reference only and prevent a verification pass.

References: [Arduino Uno R3](https://docs.arduino.cc/hardware/uno-rev3/), [official pinout](https://docs.arduino.cc/resources/pinouts/A000066-full-pinout.pdf), [official CAD](https://docs.arduino.cc/static/6bb7a3ca51ebee82a252f60c0b418787/A000066-cad-files.zip), [TI CD4511B](https://www.ti.com/lit/ds/symlink/cd4511b.pdf), [AVR8js](https://github.com/wokwi/avr8js). AVR8js is vendored with its MIT license; no runtime CDN is used.

## Rendering and pin information

Circuit topology and board-hole geometry are cached until the editable scene changes. Static circuit artwork is redrawn when an electrical result or view changes; the oscilloscope and microcontroller continue advancing each frame. Render resolution, all hole/lead geometry and drawing detail are preserved.

Off-board connections use curved flexible jumper wires. Hole-to-hole connections retain the flat solid-wire path. Wire colors lets users select insulation colors for new wires and recolor existing connections without changing endpoints. Colors are included in saved and exported circuits.

Hover a component lead or socket for its pin label, breadboard hole, shared clip, live voltage and logic state. Tap a lead on touch screens, or use Pin configuration in the inspector for the complete accessible table and orientation note. Supported IC models provide VCC/GND and input/output roles; common 555, CD4511 and 74HC595 functions have named signals. Unverified roles remain labeled as unverified.

Package sizing lists each model’s housing, lead span, lead diameter and contact grid. The audit covers all 33 device types and 211 IC presets. Instrument and peripheral housings remain illustrative, with connector-specific pin references; their physical dimensions are not manufacturer-certified. Uno clearances include the USB/barrel overhangs.

Pin references: [CD4511B](https://www.ti.com/lit/ds/symlink/cd4511b.pdf), [Kingbright SC56-11EWA](https://www.kingbrightusa.com/images/catalog/spec/sc56-11ewa.pdf), [onsemi 2N3904](https://www.onsemi.com/pdf/datasheet/2n3904-d.pdf), [Nano pinout](https://docs.arduino.cc/static/11f0c2880b9a2f2add7890e0de0ff192/A000005-full-pinout.pdf), [PS/2 interface](https://www-ug.eecg.toronto.edu/msl/nios_devices/datasheets/PS2%20Protocol.htm), [VGA connector](https://allpinouts.org/pinouts/connectors/computer_video/vga-15-pin/), [HD44780 LCD header](https://docs.circuit.rocks/displays/lcd-1602/).
