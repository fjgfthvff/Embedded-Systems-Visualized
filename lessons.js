const L=[
{id:"basics",n:"What is an embedded system?",b:["Sensor","Microcontroller","Actuator"],c:"if (temperature > 30) fanOn();",s:[
["An embedded system is a computer built into a device to do one job. Think of an automatic fan.",-1,"Room is warming up"],
["The sensor measures the real world.",0,"Temperature: 32 °C"],
["The microcontroller runs your program and makes a decision.",1,"32 > 30 is true"],
["The actuator acts on that decision.",2,"Fan ON"]]},
{id:"inside",n:"Inside a microcontroller",b:["Flash","CPU","RAM","Peripherals"],c:"count = count + 1;",s:[
["Flash keeps your program even without power.",0,"Instruction is stored"],
["The CPU fetches the instruction and runs it.",1,"Fetch and execute"],
["RAM holds variables while the power is on.",2,"count: 4 → 5"],
["Peripherals connect the chip to the outside: pins, timers, ADC, UART.",3,"Ready to talk to hardware"]]},
{id:"gpio",n:"GPIO: light an LED",b:["Code","Register","Pin 13","LED"],c:"DDRB  |= (1 << 5);  // output\nPORTB |= (1 << 5);  // HIGH",s:[
["Pin 13 on an Arduino Uno is bit 5 of Port B.",0,"LED off","00000000"],
["Setting bit 5 of DDRB makes the pin an output.",1,"DDRB, pin still LOW","00100000"],
["Setting bit 5 of PORTB drives the pin to 5 V.",2,"PORTB, pin 13: 5 V","00100000"],
["Current flows through a resistor and the LED.",3,"LED on","00100000"]]},
{id:"timer",n:"Timers",b:["16 MHz clock","Prescaler ÷256","Timer1","Flag"],c:"TCCR1B = (1 << WGM12) | (1 << CS12);\nOCR1A = 62499;",s:[
["The clock ticks 16 million times a second.",0,"16,000,000 ticks/s"],
["The prescaler slows it down.",1,"62,500 ticks/s"],
["Timer1 counts from 0 to 62499 without keeping the CPU busy.",2,"Counting…"],
["On a match it sets a flag and restarts. That is exactly 1 second.",3,"1 second passed"]]},
{id:"interrupt",n:"Interrupts",b:["Button","Main loop","ISR"],c:"attachInterrupt(digitalPinToInterrupt(2), onPress, FALLING);",s:[
["The CPU is busy running the main loop.",1,"Doing normal work"],
["A button on pin 2 pulls the signal from HIGH to LOW.",0,"Falling edge"],
["The CPU pauses and runs your short function, the ISR.",2,"onPress() runs"],
["Then it returns to where it stopped.",1,"Work resumes"]]},
{id:"adc",n:"ADC: read a sensor",b:["Voltage","ADC","Variable"],c:"int x = analogRead(A0);",s:[
["A sensor gives a voltage, which can be any value from 0 to 5 V.",0,"2.5 V"],
["The 10-bit ADC compares it with 5 V and picks one of 1024 levels.",1,"2.5 / 5 × 1024"],
["Your program gets a whole number.",2,"x = 512"]]},
{id:"pwm",n:"PWM: dim an LED",b:["Code","Timer","Pin 9","LED"],c:"analogWrite(9, 64);",s:[
["You ask for 64 out of 255.",0,"About 25%"],
["A timer switches the pin on and off very fast.",1,"▇▁▁▁▇▁▁▁▇▁▁▁"],
["The pin is HIGH for a quarter of each cycle.",2,"Average about 1.25 V"],
["Your eye cannot see the flicker, only a dimmer light.",3,"LED glows dimly"]]},
{id:"uart",n:"UART: send data",b:["Arduino TX","Wire","Computer"],c:"Serial.begin(9600);\nSerial.write('A');",s:[
["The letter A is the number 65, shown here in bits.",0,"'A' = 65","01000001"],
["After a start bit, the bits go one by one, lowest first, then a stop bit.",1,"Order: 1 0 0 0 0 0 1 0","01000001"],
["The receiver, set to the same 9600 baud, rebuilds the byte.",2,"Screen shows A","01000001"]]},
{id:"memory",n:"Memory",b:["Flash 32 KB","SRAM 2 KB","EEPROM 1 KB"],c:"const int limit PROGMEM = 30;\nint count = 0;\nEEPROM.update(0, count);",s:[
["Flash holds the program and constants marked PROGMEM.",0,"Kept without power"],
["SRAM holds changing variables. It is small and very fast.",1,"Lost at power off"],
["EEPROM saves settings. It wears out with too many writes.",2,"Kept without power"]]},
{id:"pointers",n:"Pointers and registers",b:["Pointer p","Address 0x25","PORTB"],c:"DDRB |= (1 << 5);\nvolatile uint8_t *p = &PORTB;\n*p |= (1 << 5);",s:[
["DDRB first makes pin 13 an output. A pointer is a variable that stores an address.",0,"p = &PORTB","00000000"],
["On the Uno's ATmega328P, PORTB lives at address 0x25.",1,"p holds 0x25","00000000"],
["*p means the value at that address, so writing it changes the hardware.",2,"Pin 13 HIGH","00100000"]]},
{id:"i2c",n:"I2C bus",b:["Uno (controller)","SDA A4 + SCL A5","Sensor 0x68"],c:"Wire.begin();\nWire.requestFrom(0x68, 1);\nint v = Wire.read();",s:[
["I2C uses two shared wires: data (SDA) and clock (SCL).",0,"Start"],
["The controller sends an address. Only the matching device answers.",1,"Calling 0x68"],
["The sensor acknowledges and sends one byte.",2,"Data returned"]]},
{id:"spi",n:"SPI bus",b:["Uno (controller)","MOSI, MISO, SCK","Device"],c:"SPI.begin();\ndigitalWrite(10, LOW);\nbyte in = SPI.transfer(0x42);\ndigitalWrite(10, HIGH);",s:[
["The controller pulls the chip select pin (10) LOW to pick a device.",0,"Device selected"],
["On each clock pulse one bit goes out on MOSI and one comes in on MISO.",1,"Sending 0x42","01000010"],
["After 8 pulses the two have swapped a byte.",2,"Transfer complete"]]},
{id:"rtos",n:"RTOS tasks",b:["Scheduler","Blink task","Sensor task"],c:"xTaskCreate(blink, \"B\", 128, NULL, 1, NULL);\nxTaskCreate(sense, \"S\", 128, NULL, 2, NULL);",s:[
["A real-time operating system shares one CPU between several tasks.",0,"Choosing a task"],
["The higher priority sensor task runs first.",2,"Priority 2 runs"],
["When it calls vTaskDelay it sleeps, so the blink task gets the CPU.",1,"Priority 1 runs"],
["When the delay ends, the sensor task takes over again.",2,"Preemption"]]}
];
