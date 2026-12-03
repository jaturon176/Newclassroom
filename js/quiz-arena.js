/**
 * Krunoii Classroom — Quiz Arena (Tatuga & Kahoot-style Classroom Quiz Show)
 * Topics: Algorithm & Flowchart (12), Arduino Basics (12), Sensors & Components (12) = 36 Questions
 * Modes:
 *  1) Solo Blitz Play (Instant play with speed points, streak combos, Web Audio SFX & Hall of Fame)
 *  2) Live Classroom 6-Digit PIN Room (Teacher Host on projector + Students join & race in real time via Firebase)
 *  3) Tatuga-style Lucky Student Randomizer in Live Lobby
 */

const QA_AVATARS = [
  { id: 'turtle', emoji: '🐢', name: 'เต่าทาทูก้า' },
  { id: 'fox', emoji: '🦊', name: 'จิ้งจอกโค้ด' },
  { id: 'robot', emoji: '🤖', name: 'บอตอาร์ดูโน' },
  { id: 'owl', emoji: '🦉', name: 'นกฮูกไอที' },
  { id: 'cat', emoji: '🐱', name: 'เหมียวเซนเซอร์' },
  { id: 'dragon', emoji: '🐉', name: 'มังกรอัลกอ' },
  { id: 'panda', emoji: '🐼', name: 'แพนด้าผังงาน' },
  { id: 'unicorn', emoji: '🦄', name: 'ยูนิคอร์นเมกเกอร์' }
];

const QA_QUESTION_BANK = {
  algorithm: [
    {
      cat: 'อัลกอริทึม & Flowchart',
      question: 'ข้อใดคือความหมายของ "อัลกอริทึม (Algorithm)" ที่ถูกต้องที่สุด?',
      options: [
        'ลำดับขั้นตอนวิธีการแก้ปัญหาอย่างเป็นระบบและชัดเจน',
        'อุปกรณ์ฮาร์ดแวร์สำหรับประมวลผลกราฟิกในคอมพิวเตอร์',
        'ภาษาโปรแกรมสำหรับสร้างเว็บไซต์เท่านั้น',
        'ระบบปฏิบัติการที่ติดตั้งในสมาร์ตโฟน'
      ],
      correctIndex: 0,
      explain: 'อัลกอริทึม คือ ลำดับขั้นตอนวิธีการแก้ปัญหาอย่างเป็นระบบ ชัดเจน และสามารถทำตามได้ทีละขั้นจนได้ผลลัพธ์'
    },
    {
      cat: 'อัลกอริทึม & Flowchart',
      question: 'สัญลักษณ์รูป "สี่เหลี่ยมมุมมน (แคปซูล)" ในผังงาน (Flowchart) ใช้แทนการทำงานใด?',
      options: [
        'การคำนวณหรือประมวลผล',
        'จุดเริ่มต้น (Start) และสิ้นสุด (End)',
        'การตัดสินใจตรวจสอบเงื่อนไข',
        'การรับข้อมูลจากแป้นพิมพ์'
      ],
      correctIndex: 1,
      explain: 'Terminator (สี่เหลี่ยมมุมมน/แคปซูล) ใช้ระบุจุดเริ่มต้น (Start) และจุดสิ้นสุด (End) ของผังงาน'
    },
    {
      cat: 'อัลกอริทึม & Flowchart',
      question: 'สัญลักษณ์รูป "สี่เหลี่ยมข้าวหลามตัด (Decision)" ใน Flowchart ใช้ทำหน้าที่ใด?',
      options: [
        'แสดงผลข้อความออกทางหน้าจอ',
        'กำหนดค่าตัวแปรและคำนวณทางคณิตศาสตร์',
        'ตรวจสอบเงื่อนไขเพื่อเลือกทางเดิน (จริง/เท็จ)',
        'เชื่อมต่อเส้นทางการทำงานระหว่างหน้า'
      ],
      correctIndex: 2,
      explain: 'สี่เหลี่ยมข้าวหลามตัด (Decision) ใช้ตัดสินใจตามเงื่อนไข โดยมีเส้นทางออกอย่างน้อย 2 ทาง คือ จริง (Yes/True) และ เท็จ (No/False)'
    },
    {
      cat: 'อัลกอริทึม & Flowchart',
      question: 'หากต้องการเขียนผังงานแสดงขั้นตอน "Sum = A + B" ต้องใช้สัญลักษณ์รูปทรงใด?',
      options: [
        'สี่เหลี่ยมผืนผ้า (Process)',
        'วงกลม (Connector)',
        'สี่เหลี่ยมข้าวหลามตัด (Decision)',
        'ห้าเหลี่ยม (Off-page Connector)'
      ],
      correctIndex: 0,
      explain: 'การกำหนดค่าและคำนวณทางคณิตศาสตร์ใช้สัญลักษณ์ Process รูปสี่เหลี่ยมผืนผ้า'
    },
    {
      cat: 'อัลกอริทึม & Flowchart',
      question: 'สัญลักษณ์รูป "สี่เหลี่ยมด้านขนาน (Parallelogram)" ในผังงานหมายถึงข้อใด?',
      options: [
        'การวนซ้ำแบบไม่รู้จบ',
        'การรับข้อมูลเข้า (Input) หรือแสดงผลข้อมูลออก (Output)',
        'การหยุดการทำงานชั่วคราว',
        'การเรียกใช้โปรแกรมย่อย'
      ],
      correctIndex: 1,
      explain: 'สี่เหลี่ยมด้านขนาน (Input/Output) ใช้แทนการรับข้อมูลเข้าหรือแสดงผลลัพธ์แบบไม่เจาะจงอุปกรณ์'
    },
    {
      cat: 'อัลกอริทึม & Flowchart',
      question: 'สัญลักษณ์ "ลูกศร (Flowline)" ในผังงาน Flowchart มีความสำคัญอย่างไร?',
      options: [
        'ใช้ตกแต่งให้ผังงานมีสีสันสวยงาม',
        'ใช้แสดงทิศทางและลำดับการไหลของการทำงาน',
        'ใช้แทนเครื่องหมายบวกและลบ',
        'ใช้แบ่งหน้ากระดาษ'
      ],
      correctIndex: 1,
      explain: 'ลูกศร (Flowline) ใช้เชื่อมสัญลักษณ์ต่างๆ เพื่อบอกทิศทางและลำดับขั้นตอนการทำงานของผังงาน'
    },
    {
      cat: 'อัลกอริทึม & Flowchart',
      question: 'โครงสร้างควบคุมการทำงานแบบใดที่ทำคำสั่งเรียงทีละขั้นจากบนลงล่างโดยไม่มีการกระโดดข้าม?',
      options: [
        'แบบลำดับ (Sequence)',
        'แบบทางเลือก (Selection)',
        'แบบทำซ้ำ (Iteration / Loop)',
        'แบบสุ่ม (Random)'
      ],
      correctIndex: 0,
      explain: 'โครงสร้างแบบลำดับ (Sequence) จะทำงานเรียงต่อกันไปทีละคำสั่งจากจุดเริ่มต้นจนถึงจุดสิ้นสุด'
    },
    {
      cat: 'อัลกอริทึม & Flowchart',
      question: 'หากต้องการให้โปรแกรมตรวจสอบว่า "คะแนน >= 50 ให้แสดงคำว่า ผ่าน ถ้าน้อยกว่าให้แสดง ไม่ผ่าน" เป็นโครงสร้างแบบใด?',
      options: [
        'แบบลำดับ (Sequence)',
        'แบบทางเลือก (Selection / Condition)',
        'แบบวนซ้ำไม่รู้จบ (Infinite Loop)',
        'แบบเรียงลำดับข้อมูล (Sorting)'
      ],
      correctIndex: 1,
      explain: 'การตรวจสอบเงื่อนไขเพื่อเลือกทำคำสั่งอย่างใดอย่างหนึ่ง คือ โครงสร้างแบบทางเลือก (Selection)'
    },
    {
      cat: 'อัลกอริทึม & Flowchart',
      question: 'ถ้าต้องการให้หุ่นยนต์เดินไปข้างหน้าซ้ำๆ 5 ครั้ง ควรใช้โครงสร้างควบคุมแบบใด?',
      options: [
        'แบบวนซ้ำ (Loop / Iteration)',
        'แบบทางเลือกอย่างเดียว',
        'แบบจุดเชื่อมต่อ',
        'แบบประกาศตัวแปร'
      ],
      correctIndex: 0,
      explain: 'การทำงานเดิมซ้ำหลายรอบตามจำนวนครั้งหรือเงื่อนไขที่กำหนด ใช้โครงสร้างแบบวนซ้ำ (Loop)'
    },
    {
      cat: 'อัลกอริทึม & Flowchart',
      question: 'แนวคิดเชิงคำนวณ "การแยกย่อยปัญหา (Decomposition)" คืออะไร?',
      options: [
        'การลบไฟล์ข้อมูลทิ้งทั้งหมด',
        'การแบ่งปัญหาใหญ่ที่ซับซ้อนออกเป็นปัญหาย่อยๆ ที่จัดการได้ง่ายขึ้น',
        'การเดาคำตอบโดยไม่วิเคราะห์',
        'การเขียนโปรแกรมด้วยภาษาเครื่องโดยตรง'
      ],
      correctIndex: 1,
      explain: 'Decomposition คือการแตกปัญหาใหญ่ให้เป็นส่วนย่อยๆ เพื่อให้เข้าใจและแก้ปัญหาทีละส่วนได้ง่ายขึ้น'
    },
    {
      cat: 'อัลกอริทึม & Flowchart',
      question: 'กำหนดให้ Score = 10 จากนั้นทำคำสั่ง Score = Score + 5 แล้วทำ Score = Score * 2 ค่าสุดท้ายของ Score คือข้อใด?',
      options: ['20', '25', '30', '35'],
      correctIndex: 2,
      explain: 'เริ่มจาก 10 → บวก 5 ได้ 15 → คูณ 2 ได้ 30'
    },
    {
      cat: 'อัลกอริทึม & Flowchart',
      question: '"รหัสจำลอง (Pseudocode)" มีจุดประสงค์หลักเพื่ออะไร?',
      options: [
        'เขียนอธิบายลำดับอัลกอริทึมด้วยข้อความที่อ่านเข้าใจง่ายก่อนลงมือเขียนโค้ดจริง',
        'สร้างรหัสผ่านเพื่อป้องกันไวรัสคอมพิวเตอร์',
        'แปลงไฟล์ภาพให้เป็นไฟล์เสียง',
        'ใช้ทดสอบความเร็วอินเทอร์เน็ต'
      ],
      correctIndex: 0,
      explain: 'Pseudocode ช่วยวางแผนลำดับคำสั่งด้วยภาษามนุษย์กึ่งโค้ดก่อนนำไปเขียนเป็นภาษาโปรแกรมจริง'
    }
  ],
  arduino: [
    {
      cat: 'บอร์ด Arduino เบื้องต้น',
      question: 'บอร์ด Arduino UNO R3 ใช้ชิปไมโครคอนโทรลเลอร์รุ่นใดเป็นหัวใจหลัก?',
      options: ['ATmega328P', 'Intel Core i7', 'Apple M2', 'AMD Ryzen 5'],
      correctIndex: 0,
      explain: 'Arduino UNO R3 ใช้ไมโครคอนโทรลเลอร์ตระกูล AVR รุ่น ATmega328P'
    },
    {
      cat: 'บอร์ด Arduino เบื้องต้น',
      question: 'ในโปรแกรม Arduino IDE ฟังก์ชันใดที่ทำงานเพียง "1 ครั้ง" เมื่อเปิดเครื่องหรือกด Reset?',
      options: ['void loop()', 'void setup()', 'void repeat()', 'void blink()'],
      correctIndex: 1,
      explain: 'void setup() ใช้กำหนดค่าเริ่มต้น เช่น pinMode() หรือ Serial.begin() โดยทำงานเพียงครั้งเดียวตอนเริ่ม'
    },
    {
      cat: 'บอร์ด Arduino เบื้องต้น',
      question: 'ฟังก์ชันใดในโค้ด Arduino ที่ทำงาน "วนซ้ำต่อเนื่องตลอดเวลา"?',
      options: ['void setup()', 'void start()', 'void loop()', 'void end()'],
      correctIndex: 2,
      explain: 'void loop() จะรันคำสั่งภายในซ้ำไปเรื่อยๆ ตลอดเวลาที่บอร์ดมีไฟเลี้ยง'
    },
    {
      cat: 'บอร์ด Arduino เบื้องต้น',
      question: 'คำสั่ง pinMode(13, OUTPUT); ในภาษา Arduino มีความหมายว่าอย่างไร?',
      options: [
        'กำหนดให้ขาดิจิทัล 13 ทำหน้าที่ส่งสัญญาณออก (Output)',
        'กำหนดให้ขาดิจิทัล 13 ทำหน้าที่รับค่าจากสวิตช์ (Input)',
        'สั่งปิดการทำงานของบอร์ด Arduino',
        'หน่วงเวลาการทำงาน 13 วินาที'
      ],
      correctIndex: 0,
      explain: 'pinMode(pin, OUTPUT) ใช้ตั้งค่าขานั้นให้ส่งแรงดันไฟออกไปควบคุมอุปกรณ์ เช่น LED หรือ Buzzer'
    },
    {
      cat: 'บอร์ด Arduino เบื้องต้น',
      question: 'คำสั่ง digitalWrite(13, HIGH); จะทำให้หลอด LED ที่ต่อขา 13 (แบบ Active High) เป็นอย่างไร?',
      options: [
        'หลอด LED ดับสนิท',
        'หลอด LED ติดสว่าง (จ่ายไฟ 5V ออกที่ขา 13)',
        'หลอด LED เปลี่ยนสีอัตโนมัติ',
        'บอร์ดรีสตาร์ตตัวเองทันที'
      ],
      correctIndex: 1,
      explain: 'HIGH หมายถึงจ่ายลอจิก 1 (แรงดัน 5V บน Arduino UNO) ทำให้หลอด LED ติดสว่าง'
    },
    {
      cat: 'บอร์ด Arduino เบื้องต้น',
      question: 'คำสั่ง delay(2000); จะหน่วงเวลาการทำงานของบอร์ด Arduino นานเท่าไร?',
      options: ['0.2 วินาที', '2 วินาที', '20 วินาที', '2,000 วินาที'],
      correctIndex: 1,
      explain: 'delay() ใช้หน่วยเป็นมิลลิวินาที (ms) โดย 1,000 ms = 1 วินาที ดังนั้น 2,000 ms = 2 วินาที'
    },
    {
      cat: 'บอร์ด Arduino เบื้องต้น',
      question: 'สัญลักษณ์ตัวหนอน (~) หน้าหมายเลขขาบนบอร์ด Arduino UNO (เช่น ~3, ~5, ~6, ~9, ~10, ~11) คือขาอะไร?',
      options: [
        'ขา PWM สำหรับควบคุมความสว่างไฟ LED หรือความเร็วมอเตอร์',
        'ขาเสียบสายอินเทอร์เน็ต LAN',
        'ขาที่ใช้งานไม่ได้แล้ว',
        'ขาจ่ายไฟกระแสสลับ 220V'
      ],
      correctIndex: 0,
      explain: 'ขาที่มีสัญลักษณ์ ~ รองรับสัญญาณ PWM (analogWrite ค่า 0–255) ใช้หรี่ไฟหรือคุมความเร็วมอเตอร์'
    },
    {
      cat: 'บอร์ด Arduino เบื้องต้น',
      question: 'ขา Analog Input (A0 – A5) บนบอร์ด Arduino UNO เมื่ออ่านค่าด้วย analogRead() จะได้ตัวเลขในช่วงใด?',
      options: ['0 ถึง 1', '0 ถึง 100', '0 ถึง 1023', '0 ถึง 10000'],
      correctIndex: 2,
      explain: 'ADC ของ Arduino UNO มีความละเอียด 10-bit จึงแปลงสัญญาณแอนะล็อกเป็นค่าตัวเลข 0 ถึง 1023'
    },
    {
      cat: 'บอร์ด Arduino เบื้องต้น',
      question: 'ขา GND บนบอร์ด Arduino ย่อมาจากอะไร และใช้เชื่อมต่อกับขั้วใดของวงจร?',
      options: [
        'Ground คือขั้วลบ (0V) หรือจุดอ้างอิงร่วมของวงจร',
        'Green Node คือขาส่งสัญญาณสีเขียว',
        'Gain Data คือขาขยายความเร็วซีพียู',
        'Global Network คือขาต่อ Wi-Fi'
      ],
      correctIndex: 0,
      explain: 'GND (Ground) คือขั้วลบ 0 โวลต์ ทุกอุปกรณ์ในวงจรต้องต่อ GND ร่วมกันเพื่อให้วงจรครบ'
    },
    {
      cat: 'บอร์ด Arduino เบื้องต้น',
      question: 'ทำไมการต่อหลอด LED เข้ากับขา 5V ของ Arduino จึงควรต่อ "ตัวต้านทาน (Resistor)" อนุกรมไว้ด้วย?',
      options: [
        'เพื่อจำกัดกระแสไฟฟ้าไม่ให้ไหลผ่าน LED มากเกินไปจนหลอดขาด',
        'เพื่อทำให้หลอด LED กะพริบเองโดยไม่ต้องเขียนโค้ด',
        'เพื่อเพิ่มแรงดันไฟฟ้าจาก 5V เป็น 220V',
        'เพื่อให้บอร์ดเชื่อมต่อ Bluetooth ได้'
      ],
      correctIndex: 0,
      explain: 'ตัวต้านทาน (เช่น 220Ω–330Ω) ช่วยจำกัดกระแสไฟฟ้า ป้องกันไม่ให้ LED และขา Arduino เสียหาย'
    },
    {
      cat: 'บอร์ด Arduino เบื้องต้น',
      question: 'คำสั่ง Serial.begin(9600); ใน Arduino มีหน้าที่ทำอะไร?',
      options: [
        'เริ่มต้นการสื่อสารอนุกรมเพื่อส่งข้อความแสดงผลบน Serial Monitor ที่ความเร็ว 9600 bps',
        'ตั้งเวลาให้บอร์ดทำงาน 9600 วินาที',
        'สั่งให้มอเตอร์หมุน 9600 รอบ',
        'ลบโค้ดทั้งหมดออกจากบอร์ด'
      ],
      correctIndex: 0,
      explain: 'Serial.begin(9600) เปิดการสื่อสาร Serial เพื่อดูค่าเซนเซอร์หรือข้อความผ่าน Serial Monitor บนคอมพิวเตอร์'
    },
    {
      cat: 'บอร์ด Arduino เบื้องต้น',
      question: 'แผงทดลอง "Breadboard (โฟโต้บอร์ด)" มีประโยชน์อย่างไรในการต่อวงจร Arduino?',
      options: [
        'ใช้เสียบอุปกรณ์และสายจัมเปอร์ทดลองต่อวงจรได้ทันทีโดยไม่ต้องบัดกรี',
        'ใช้แทนแบตเตอรี่สำรองไฟ',
        'ใช้เขียนโปรแกรมแทนคอมพิวเตอร์',
        'ใช้ขยายสัญญาณ Wi-Fi ในห้องเรียน'
      ],
      correctIndex: 0,
      explain: 'Breadboard ช่วยให้ทดลองต่อวงจรและปรับแก้ไขสายไฟได้สะดวก รวดเร็ว โดยไม่ต้องใช้หัวแร้งบัดกรี'
    }
  ],
  sensors: [
    {
      cat: 'เซนเซอร์ & อุปกรณ์เบื้องต้น',
      question: 'เซนเซอร์รุ่น "DHT11 / DHT22" ใช้สำหรับตรวจวัดค่าใด?',
      options: [
        'ระยะทางของวัตถุ',
        'อุณหภูมิและความชื้นในอากาศ',
        'ความเข้มของแสงอาทิตย์',
        'อัตราการเต้นของหัวใจ'
      ],
      correctIndex: 1,
      explain: 'DHT11 และ DHT22 เป็นเซนเซอร์ยอดนิยมสำหรับวัดอุณหภูมิ (°C) และความชื้นสัมพัทธ์ (%RH)'
    },
    {
      cat: 'เซนเซอร์ & อุปกรณ์เบื้องต้น',
      question: 'เซนเซอร์ Ultrasonic รุ่น "HC-SR04" ใช้หลักการใดในการวัดระยะห่างของสิ่งกีดขวาง?',
      options: [
        'ส่งและรับคลื่นเสียงความถี่สูง (Ultrasonic) ที่สะท้อนกลับมา',
        'วัดความชื้นในดินรอบๆ วัตถุ',
        'วัดอุณหภูมิของวัตถุ',
        'ตรวจจับสนามแม่เหล็ก'
      ],
      correctIndex: 0,
      explain: 'HC-SR04 ปล่อยคลื่นเสียงอัลตราโซนิกจากขา Trig แล้วจับเวลาคลื่นสะท้อนกลับที่ขา Echo เพื่อคำนวณระยะทาง'
    },
    {
      cat: 'เซนเซอร์ & อุปกรณ์เบื้องต้น',
      question: 'เซนเซอร์ "LDR (Light Dependent Resistor)" ใช้ตรวจจับสิ่งใด?',
      options: [
        'ความเข้มของแสง (มืด/สว่าง)',
        'ก๊าซหุงต้มและควันไฟ',
        'เสียงปรบมือ',
        'ความเร็วลม'
      ],
      correctIndex: 0,
      explain: 'LDR คือตัวต้านทานไวแสง ค่าความต้านทานจะเปลี่ยนตามปริมาณแสง นิยมใช้ทำโคมไฟเปิด-ปิดอัตโนมัติ'
    },
    {
      cat: 'เซนเซอร์ & อุปกรณ์เบื้องต้น',
      question: 'เซนเซอร์ "PIR (Passive Infrared Sensor)" นิยมนำมาใช้ในระบบใด?',
      options: [
        'ตรวจจับการเคลื่อนไหวของคนหรือสัตว์ เช่น ไฟเปิดเองเมื่อเดินผ่าน หรือสัญญาณกันขโมย',
        'วัดค่าความเป็นกรด-ด่างของน้ำ',
        'ชั่งน้ำหนักสิ่งของ',
        'วัดความชื้นในดิน'
      ],
      correctIndex: 0,
      explain: 'PIR ตรวจจับการเปลี่ยนแปลงของรังสีอินฟราเรด (ความร้อน) จากร่างกายสิ่งมีชีวิตที่เคลื่อนที่ผ่าน'
    },
    {
      cat: 'เซนเซอร์ & อุปกรณ์เบื้องต้น',
      question: 'หากต้องการสร้างโครงงาน "ระบบรดน้ำต้นไม้อัตโนมัติ" ควรเลือกใช้เซนเซอร์ใดเป็นหลัก?',
      options: [
        'เซนเซอร์วัดความชื้นในดิน (Soil Moisture Sensor)',
        'เซนเซอร์ตรวจจับก๊าซ MQ-2',
        'เซนเซอร์อ่านบัตร RFID',
        'เซนเซอร์วัดอัตราการเต้นหัวใจ'
      ],
      correctIndex: 0,
      explain: 'Soil Moisture Sensor วัดระดับความแห้ง/ชื้นของดิน เพื่อสั่งเปิดปั๊มน้ำเมื่อดินแห้งและหยุดเมื่อดินชื้นพอแล้ว'
    },
    {
      cat: 'เซนเซอร์ & อุปกรณ์เบื้องต้น',
      question: 'เซนเซอร์ตระกูล "MQ-2" ใช้สำหรับตรวจจับสิ่งใดเพื่อความปลอดภัยในบ้าน?',
      options: [
        'ควันไฟและก๊าซไวไฟ (เช่น ก๊าซหุงต้ม LPG)',
        'ระดับน้ำในถังเก็บน้ำ',
        'สีของลูกบอล',
        'ความเร็วของรถยนต์'
      ],
      correctIndex: 0,
      explain: 'MQ-2 เป็นเซนเซอร์ตรวจจับควันและก๊าซไวไฟ นิยมใช้ทำระบบแจ้งเตือนแก๊สรั่วหรือไฟไหม้'
    },
    {
      cat: 'เซนเซอร์ & อุปกรณ์เบื้องต้น',
      question: 'เซนเซอร์ "อินฟราเรด (IR Sensor)" นิยมนำมาใช้สร้างหุ่นยนต์ประเภทใดมากที่สุด?',
      options: [
        'หุ่นยนต์เดินตามเส้น (Line Following Robot) และตรวจจับสิ่งกีดขวางระยะใกล้',
        'หุ่นยนต์พยากรณ์อากาศ',
        'หุ่นยนต์วัดความดันโลหิต',
        'หุ่นยนต์ชั่งน้ำหนัก'
      ],
      correctIndex: 0,
      explain: 'IR Sensor แยกแยะพื้นสีดำ-สีขาวได้จากการสะท้อนแสงอินฟราเรด จึงนิยมมากในหุ่นยนต์เดินตามเส้น'
    },
    {
      cat: 'เซนเซอร์ & อุปกรณ์เบื้องต้น',
      question: 'อุปกรณ์ "โมดูลรีเลย์ (Relay Module)" มีหน้าที่สำคัญอย่างไรเมื่อต่อกับ Arduino?',
      options: [
        'เป็นสวิตช์ตัดต่อด้วยไฟฟ้า เพื่อให้ Arduino สั่งเปิด-ปิดอุปกรณ์ไฟแรงดันสูง (เช่น ปั๊มน้ำ/ไฟบ้าน 220V) ได้',
        'วัดอุณหภูมิห้องเรียน',
        'เก็บข้อมูลลงเมมโมรี่การ์ด',
        'ส่งเสียงดนตรีเตือนภัย'
      ],
      correctIndex: 0,
      explain: 'รีเลย์ทำหน้าที่เหมือนสวิตช์แม่เหล็กไฟฟ้า ช่วยแยกวงจรไฟต่ำ 5V ของ Arduino ออกจากวงจรไฟสูงอย่างปลอดภัย'
    },
    {
      cat: 'เซนเซอร์ & อุปกรณ์เบื้องต้น',
      question: '"เซอร์โวมอเตอร์ (Servo Motor)" รุ่น SG90 นิยมนำมาใช้ทำงานลักษณะใด?',
      options: [
        'หมุนกำหนดมุมองศาได้แม่นยำ (0–180 องศา) เช่น ไม้กั้นรถ หรือถังขยะเปิดฝาอัตโนมัติ',
        'วัดความเข้มแสงอาทิตย์',
        'เชื่อมต่ออินเทอร์เน็ต Wi-Fi',
        'แสดงข้อความตัวอักษร 2 บรรทัด'
      ],
      correctIndex: 0,
      explain: 'Servo Motor ควบคุมมุมการหมุนได้อย่างแม่นยำ เหมาะกับไม้กั้นประตู แขนกล และฝาถังขยะอัตโนมัติ'
    },
    {
      cat: 'เซนเซอร์ & อุปกรณ์เบื้องต้น',
      question: 'อุปกรณ์ "Buzzer (บัซเซอร์)" ในชุดทดลอง Arduino ใช้ทำหน้าที่อะไร?',
      options: [
        'ส่งเสียงสัญญาณเตือน (Beep) หรือเล่นโน้ตดนตรีสั้นๆ',
        'วัดระยะทางด้วยแสงเลเซอร์',
        'จ่ายไฟเลี้ยงให้กับบอร์ด',
        'ควบคุมความสว่างหน้าจอ'
      ],
      correctIndex: 0,
      explain: 'Buzzer เป็นอุปกรณ์ Output ที่สร้างเสียงเตือนเมื่อเงื่อนไขเป็นจริง เช่น เตือนแก๊สรั่ว หรือเตือนสิ่งกีดขวางใกล้เกินไป'
    },
    {
      cat: 'เซนเซอร์ & อุปกรณ์เบื้องต้น',
      question: 'การดูขั้วของหลอด LED ปกติ ขาที่ "ยาวกว่า" คือขั้วใด?',
      options: [
        'ขั้วบวก (Anode : +)',
        'ขั้วลบ (Cathode : -)',
        'ขากราวด์ (GND)',
        'ขารับสัญญาณแอนะล็อก'
      ],
      correctIndex: 0,
      explain: 'หลอด LED มีขั้วชัดเจน: ขายาว = ขั้วบวก (Anode +) และขาสั้น/ด้านบากแบน = ขั้วลบ (Cathode -)'
    },
    {
      cat: 'เซนเซอร์ & อุปกรณ์เบื้องต้น',
      question: '"ตัวต้านทานปรับค่าได้ (Potentiometer)" เมื่อหมุนแกนไปมาจะส่งสัญญาณแบบใดเข้าสู่บอร์ด Arduino?',
      options: [
        'สัญญาณแอนะล็อก (Analog) ที่มีแรงดันเปลี่ยนแปลงต่อเนื่อง ต่อเข้าขา A0–A5',
        'สัญญาณ Wi-Fi ความเร็วสูง',
        'สัญญาณเสียงดิจิทัล',
        'แรงดันไฟฟ้ากระแสสลับ 220V'
      ],
      correctIndex: 0,
      explain: 'Potentiometer แบ่งแรงดันไฟฟ้าได้ต่อเนื่องตั้งแต่ 0V ถึง 5V ใช้หมุนปรับความสว่าง LED หรือมุม Servo ได้'
    }
  ]
};

// Runtime State for Quiz Arena
const qaState = {
  isActiveView: false,
  mode: 'hub', // 'hub' | 'solo_play' | 'solo_result' | 'live_host' | 'live_player'
  soundEnabled: true,
  selectedAvatar: 'turtle',
  selectedTopic: 'all',
  questionCount: 15,
  timePerQuestion: 15,
  isFullscreen: false,

  // Solo state
  questions: [],
  currentIndex: 0,
  score: 0,
  streak: 0,
  maxStreak: 0,
  correctCount: 0,
  answeredCurrent: false,
  timerInterval: null,
  remainingSec: 15,
  questionStartMs: 0,

  // Live Classroom Room (Firebase)
  activePin: null,
  roomRef: null,
  roomData: null,
  allScores: {},
  scoresListenerAttached: false,
  activeRoomsMap: {},
  roomsListListenerAttached: false,
  hostTimerInterval: null,
  playerAnsweredQIdx: -1,
  playerLastAward: 0,
  playerLastCorrect: false
};

/* =============================================================
   WEB AUDIO SYNTHESIZER (PURE ZERO-ASSET SOUND EFFECTS)
============================================================= */
let qaAudioCtx = null;
function playQaSound(type) {
  if (!qaState.soundEnabled) return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!qaAudioCtx) qaAudioCtx = new AudioCtx();
    if (qaAudioCtx.state === 'suspended') qaAudioCtx.resume();

    const now = qaAudioCtx.currentTime;
    const playTone = (freq, start, dur, wave = 'triangle', gainVal = 0.14) => {
      const osc = qaAudioCtx.createOscillator();
      const gain = qaAudioCtx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(gainVal, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.connect(gain);
      gain.connect(qaAudioCtx.destination);
      osc.start(start);
      osc.stop(start + dur);
    };

    if (type === 'correct') {
      playTone(523.25, now, 0.12, 'triangle', 0.16);
      playTone(659.25, now + 0.08, 0.12, 'triangle', 0.16);
      playTone(783.99, now + 0.16, 0.24, 'triangle', 0.18);
    } else if (type === 'wrong') {
      playTone(220, now, 0.18, 'sawtooth', 0.11);
      playTone(175, now + 0.15, 0.28, 'sawtooth', 0.11);
    } else if (type === 'tick') {
      playTone(880, now, 0.05, 'sine', 0.08);
    } else if (type === 'fanfare') {
      playTone(523.25, now, 0.14, 'triangle', 0.16);
      playTone(659.25, now + 0.12, 0.14, 'triangle', 0.16);
      playTone(783.99, now + 0.24, 0.14, 'triangle', 0.16);
      playTone(1046.5, now + 0.36, 0.42, 'triangle', 0.2);
    } else if (type === 'pop') {
      playTone(620, now, 0.07, 'sine', 0.12);
    }
  } catch (e) {}
}

function toggleQaSound() {
  qaState.soundEnabled = !qaState.soundEnabled;
  const btn = document.getElementById('qa-sound-btn');
  if (btn) {
    btn.innerHTML = qaState.soundEnabled
      ? `<i class="fa-solid fa-volume-high"></i> เสียง: เปิด`
      : `<i class="fa-solid fa-volume-xmark"></i> เสียง: ปิด`;
  }
  if (qaState.soundEnabled) playQaSound('pop');
}

/* =============================================================
   LIFECYCLE & HELPERS
============================================================= */
function getQaPlayerId() {
  if (!currentUser) return 'guest_' + Math.floor(Math.random() * 10000);
  return String(currentUser.studentId || currentUser.username || 'admin').replace(/[.#$\[\]\/]/g, '_');
}

function getQaAvatarEmoji(avatarId) {
  const found = QA_AVATARS.find(a => a.id === avatarId);
  return found ? found.emoji : '🐢';
}

function shuffleQaArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildQaQuestionDeck(topic, count) {
  let pool = [];
  if (topic === 'algorithm') {
    pool = [...QA_QUESTION_BANK.algorithm];
  } else if (topic === 'arduino') {
    pool = [...QA_QUESTION_BANK.arduino];
  } else if (topic === 'sensors') {
    pool = [...QA_QUESTION_BANK.sensors];
  } else {
    pool = [
      ...QA_QUESTION_BANK.algorithm,
      ...QA_QUESTION_BANK.arduino,
      ...QA_QUESTION_BANK.sensors
    ];
  }

  const shuffled = shuffleQaArray(pool).slice(0, Math.min(count, pool.length));
  // Also shuffle answer options for each question so students can't just memorize position A/B/C/D!
  return shuffled.map(q => {
    const tagged = q.options.map((text, idx) => ({ text, isCorrect: idx === q.correctIndex }));
    const mixed = shuffleQaArray(tagged);
    return {
      cat: q.cat,
      question: q.question,
      options: mixed.map(m => m.text),
      correctIndex: mixed.findIndex(m => m.isCorrect),
      explain: q.explain || ''
    };
  });
}

function initQaFirebaseListeners() {
  if (!qaState.scoresListenerAttached && typeof listenToData === 'function') {
    qaState.scoresListenerAttached = true;
    listenToData('quiz_arena_scores', (data) => {
      qaState.allScores = data || {};
      if (qaState.isActiveView && qaState.mode === 'hub') {
        renderQaHubLeaderboard();
      }
    });
  }
  if (!qaState.roomsListListenerAttached && typeof listenToData === 'function') {
    qaState.roomsListListenerAttached = true;
    listenToData('quiz_arena_rooms', (data) => {
      qaState.activeRoomsMap = data || {};
      if (qaState.isActiveView && qaState.mode === 'hub') {
        renderQaActiveRoomsStrip();
      }
    });
  }
}

window.onEnterQuizArenaView = function() {
  qaState.isActiveView = true;
  initQaFirebaseListeners();
  initQaKeyboardShortcuts();
  renderQaAvatarPicker();
  renderQaHubLeaderboard();
  renderQaActiveRoomsStrip();
  showQaScreen('hub');
};

window.onLeaveQuizArenaView = function() {
  qaState.isActiveView = false;
  clearQaTimers();
  exitQaFullscreen();
  detachQaRoomListener();
};

let qaKeyboardBound = false;
function initQaKeyboardShortcuts() {
  if (qaKeyboardBound) return;
  qaKeyboardBound = true;
  window.addEventListener('keydown', (e) => {
    if (!qaState.isActiveView) return;
    if (e.key === 'Escape' && qaState.isFullscreen && !document.fullscreenElement) {
      exitQaFullscreen();
      return;
    }
    if (['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)) return;

    const mapKeys = { '1': 0, '2': 1, '3': 2, '4': 3 };
    if (mapKeys[e.key] !== undefined) {
      if (qaState.mode === 'solo_play' && !qaState.answeredCurrent) {
        submitQaSoloAnswer(mapKeys[e.key]);
      } else if (qaState.mode === 'live_player' && qaState.roomData?.phase === 'question') {
        submitQaLiveAnswer(mapKeys[e.key]);
      }
    }
  });

  const onQaFsChange = () => {
    const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
    if (!fsEl && qaState.isFullscreen) {
      exitQaFullscreen();
    }
  };
  document.addEventListener('fullscreenchange', onQaFsChange);
  document.addEventListener('webkitfullscreenchange', onQaFsChange);
}

function clearQaTimers() {
  if (qaState.timerInterval) {
    clearInterval(qaState.timerInterval);
    qaState.timerInterval = null;
  }
  if (qaState.hostTimerInterval) {
    clearInterval(qaState.hostTimerInterval);
    qaState.hostTimerInterval = null;
  }
}

function showQaScreen(screenName) {
  qaState.mode = screenName;
  const screens = ['hub', 'solo_play', 'solo_result', 'live_host', 'live_player'];
  screens.forEach(s => {
    const el = document.getElementById(`qa-screen-${s}`);
    if (el) el.style.display = s === screenName ? 'block' : 'none';
  });
}

function renderQaAvatarPicker() {
  const wrap = document.getElementById('qa-avatar-picker');
  if (!wrap) return;
  wrap.innerHTML = QA_AVATARS.map(av => {
    const active = qaState.selectedAvatar === av.id;
    return `
      <button type="button" class="qa-avatar-chip ${active ? 'active' : ''}" onclick="selectQaAvatar('${av.id}')" title="${av.name}">
        <span style="font-size:1.45rem;">${av.emoji}</span>
        <span style="font-size:0.72rem; font-weight:700;">${av.name}</span>
      </button>
    `;
  }).join('');
}

function selectQaAvatar(avatarId) {
  qaState.selectedAvatar = avatarId;
  playQaSound('pop');
  renderQaAvatarPicker();
}

function renderQaActiveRoomsStrip() {
  const box = document.getElementById('qa-open-rooms-list');
  if (!box) return;

  const isTeacher = currentUser && currentUser.role !== 'student';
  const now = Date.now();
  const rooms = Object.values(qaState.activeRoomsMap || {}).filter(r => {
    if (!r || !r.pin || r.phase === 'ended') return false;
    // Ignore stale rooms older than 3 hours
    if (r.createdAt && now - r.createdAt > 10800000) return false;
    return true;
  });

  if (rooms.length === 0) {
    box.innerHTML = `<span style="font-size:0.8rem; color:#94a3b8;">ยังไม่มีห้องแข่งสดที่เปิดอยู่ในขณะนี้ (กดกรอกรหัส PIN 6 หลัก หรือเล่นโหมดฝึกเดี่ยวได้เลย)</span>`;
    return;
  }

  let headerHtml = '';
  if (isTeacher && rooms.length >= 2) {
    headerHtml = `
      <div style="display:flex; justify-content:flex-end; margin-bottom:4px;">
        <button type="button" class="btn btn-sm btn-danger" onclick="closeAllQaLiveRooms()" style="border-radius:8px; font-weight:800; font-size:0.74rem; padding:3px 10px;">
          <i class="fa-solid fa-trash-can"></i> ปิดห้องทั้งหมด (${rooms.length} ห้อง)
        </button>
      </div>
    `;
  }

  box.innerHTML = headerHtml + rooms.map(r => {
    const playerCount = Object.keys(r.players || {}).length;
    const statusText = r.phase === 'lobby' ? 'กำลังรอเริ่ม' : (r.phase === 'podium' ? 'จบเกมแล้ว' : 'กำลังแข่งอยู่');
    return `
      <div class="qa-live-room-chip" style="cursor:default; flex-wrap:wrap;">
        <div style="display:flex; align-items:center; gap:8px; flex:1; min-width:160px; cursor:pointer;" onclick="joinQaLiveRoomByPin('${r.pin}')">
          <span class="qa-live-dot"></span>
          <span><strong>PIN ${r.pin}</strong> • ${r.topicLabel || 'รวมทุกหมวด'} (${playerCount} คน • ${statusText})</span>
        </div>
        <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
          <button type="button" class="btn btn-sm" onclick="joinQaLiveRoomByPin('${r.pin}')" style="background:#fde047; color:#0f172a; border:none; border-radius:999px; font-weight:800; font-size:0.74rem; padding:3px 10px;">
            เข้าร่วมเลย →
          </button>
          ${isTeacher ? `
            <button type="button" class="btn btn-sm" onclick="rejoinQaHostRoom('${r.pin}')" style="background:#4f46e5; color:#ffffff; border:none; border-radius:999px; font-weight:800; font-size:0.74rem; padding:3px 10px;" title="กลับเข้าไปควบคุมห้องนี้ในฐานะครู">
              <i class="fa-solid fa-sliders"></i> คุมห้อง
            </button>
            <button type="button" class="btn btn-sm btn-danger" onclick="forceCloseQaLiveRoom('${r.pin}')" style="border-radius:999px; font-weight:800; font-size:0.74rem; padding:3px 10px;" title="ปิดและลบห้องแข่งสดนี้ทันที">
              <i class="fa-solid fa-xmark"></i> ปิดห้อง
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }).join('');
}

function rejoinQaHostRoom(pin) {
  if (!pin) return;
  playQaSound('pop');
  subscribeQaLiveRoom(pin, 'live_host');
}

function forceCloseQaLiveRoom(pin) {
  if (!pin) return;
  showPopupConfirm(
    `ปิดห้องแข่งสด PIN ${pin}?`,
    `ต้องการปิดห้อง PIN ${pin} ทันทีหรือไม่? นักเรียนในห้องจะถูกพากลับหน้าหลักอัตโนมัติ`,
    'ปิดห้องทันที',
    'warning'
  ).then((confirmed) => {
    if (!confirmed) return;
    if (typeof updateData === 'function') {
      updateData(`quiz_arena_rooms/${pin}`, { phase: 'ended' }).then(() => {
        setTimeout(() => {
          try { if (db) db.ref(`quiz_arena_rooms/${pin}`).remove(); } catch (e) {}
        }, 1200);
      });
    }
    if (qaState.activePin === pin) {
      backToQaHub();
    }
    showPopupSuccess('ปิดห้องเรียบร้อย!', `ปิดห้องแข่งสด PIN ${pin} แล้ว`);
  });
}

function closeAllQaLiveRooms() {
  const rooms = Object.values(qaState.activeRoomsMap || {}).filter(r => r && r.pin && r.phase !== 'ended');
  if (rooms.length === 0) return;
  showPopupConfirm(
    `ปิดห้องแข่งสดทั้งหมด (${rooms.length} ห้อง)?`,
    'ต้องการปิดและล้างห้องแข่งสดที่เปิดค้างอยู่ทั้งหมดหรือไม่?',
    'ปิดทั้งหมดทันที',
    'warning'
  ).then((confirmed) => {
    if (!confirmed) return;
    rooms.forEach(r => {
      if (typeof updateData === 'function') {
        updateData(`quiz_arena_rooms/${r.pin}`, { phase: 'ended' }).then(() => {
          setTimeout(() => {
            try { if (db) db.ref(`quiz_arena_rooms/${r.pin}`).remove(); } catch (e) {}
          }, 1200);
        });
      }
    });
    showPopupSuccess('ปิดห้องทั้งหมดแล้ว!', `ปิดห้องแข่งสดทั้งหมด ${rooms.length} ห้องเรียบร้อย`);
  });
}

function renderQaHubLeaderboard() {
  const tbody = document.getElementById('qa-hub-leaderboard-body');
  if (!tbody) return;

  const list = Object.values(qaState.allScores || {});
  list.sort((a, b) => (b.bestScore || 0) - (a.bestScore || 0));

  if (list.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; padding:18px; color:#94a3b8;">ยังไม่มีสถิติคะแนน มาเป็นคนแรกที่ขึ้นอันดับ 1 กันเลย!</td></tr>`;
    return;
  }

  tbody.innerHTML = list.slice(0, 10).map((item, idx) => {
    const medal = idx === 0 ? '🥇' : (idx === 1 ? '🥈' : (idx === 2 ? '🥉' : `#${idx + 1}`));
    return `
      <tr>
        <td style="text-align:center; font-weight:800; font-size:1rem;">${medal}</td>
        <td style="font-weight:800; color:#f8fafc;">${getQaAvatarEmoji(item.avatar)} ${item.name || 'ผู้เล่น'}</td>
        <td style="text-align:center;"><span class="badge badge-purple">${item.classLevel || '-'}</span></td>
        <td style="text-align:center; font-weight:900; color:#fde047;">${(item.bestScore || 0).toLocaleString()}</td>
        <td style="text-align:center; color:#34d399; font-weight:700;">${item.bestAccuracy || 0}% (🔥${item.bestStreak || 0})</td>
      </tr>
    `;
  }).join('');
}

/* =============================================================
   FULLSCREEN TOGGLE FOR QUIZ ARENA (GREAT FOR PROJECTOR!)
============================================================= */
function toggleQaFullscreen() {
  if (qaState.isFullscreen) {
    exitQaFullscreen();
  } else {
    enterQaFullscreen();
  }
}

function enterQaFullscreen() {
  const wrap = document.getElementById('qa-arena-container');
  if (!wrap) return;
  qaState.isFullscreen = true;
  wrap.classList.add('qa-fullscreen-active');
  document.body.classList.add('qa-is-fullscreen');
  updateQaFullscreenBtn();

  const req = document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
  if (typeof req === 'function') {
    try { req.call(document.documentElement)?.catch?.(() => {}); } catch (e) {}
  }
}

function exitQaFullscreen() {
  const wrap = document.getElementById('qa-arena-container');
  qaState.isFullscreen = false;
  if (wrap) wrap.classList.remove('qa-fullscreen-active');
  document.body.classList.remove('qa-is-fullscreen');
  updateQaFullscreenBtn();

  if (document.fullscreenElement || document.webkitFullscreenElement) {
    const exitFs = document.exitFullscreen || document.webkitExitFullscreen;
    if (typeof exitFs === 'function') {
      try { exitFs.call(document); } catch (e) {}
    }
  }
}

function updateQaFullscreenBtn() {
  const btn = document.getElementById('qa-fullscreen-btn');
  if (!btn) return;
  btn.innerHTML = qaState.isFullscreen
    ? `<i class="fa-solid fa-compress"></i> ออกจากเต็มจอ`
    : `<i class="fa-solid fa-expand"></i> เต็มหน้าจอ`;
}

/* =============================================================
   MODE 1: SOLO BLITZ QUIZ SHOW
============================================================= */
function startQaSoloGame() {
  const topicEl = document.getElementById('qa-topic-select');
  const countEl = document.getElementById('qa-count-select');
  const timeEl = document.getElementById('qa-time-select');

  qaState.selectedTopic = topicEl ? topicEl.value : 'all';
  qaState.questionCount = countEl ? Number(countEl.value) || 15 : 15;
  qaState.timePerQuestion = timeEl ? Number(timeEl.value) || 15 : 15;

  qaState.questions = buildQaQuestionDeck(qaState.selectedTopic, qaState.questionCount);
  qaState.currentIndex = 0;
  qaState.score = 0;
  qaState.streak = 0;
  qaState.maxStreak = 0;
  qaState.correctCount = 0;
  qaState.answeredCurrent = false;

  playQaSound('pop');
  showQaScreen('solo_play');
  renderQaSoloQuestion();
}

function renderQaSoloQuestion() {
  clearQaTimers();
  const q = qaState.questions[qaState.currentIndex];
  if (!q) {
    finishQaSoloGame();
    return;
  }

  qaState.answeredCurrent = false;
  qaState.remainingSec = qaState.timePerQuestion;
  qaState.questionStartMs = Date.now();

  const total = qaState.questions.length;
  document.getElementById('qa-solo-progress').innerText = `ข้อที่ ${qaState.currentIndex + 1} / ${total}`;
  document.getElementById('qa-solo-cat-badge').innerText = q.cat;
  document.getElementById('qa-solo-score-display').innerText = `${qaState.score.toLocaleString()} คะแนน`;

  const streakEl = document.getElementById('qa-solo-streak-badge');
  if (streakEl) {
    if (qaState.streak >= 2) {
      streakEl.style.display = 'inline-flex';
      streakEl.innerText = `🔥 Combo x${qaState.streak}`;
    } else {
      streakEl.style.display = 'none';
    }
  }

  document.getElementById('qa-solo-question-text').innerText = q.question;
  const feedbackBox = document.getElementById('qa-solo-feedback');
  if (feedbackBox) feedbackBox.style.display = 'none';

  const shapes = [
    { icon: '▲', colorCls: 'qa-tile-red', key: '1' },
    { icon: '◆', colorCls: 'qa-tile-blue', key: '2' },
    { icon: '●', colorCls: 'qa-tile-yellow', key: '3' },
    { icon: '■', colorCls: 'qa-tile-green', key: '4' }
  ];

  const grid = document.getElementById('qa-solo-tiles-grid');
  grid.innerHTML = q.options.map((opt, idx) => {
    const s = shapes[idx % 4];
    return `
      <button type="button" id="qa-solo-tile-${idx}" class="qa-answer-tile ${s.colorCls}" onclick="submitQaSoloAnswer(${idx})">
        <span class="qa-tile-shape">${s.icon}</span>
        <span class="qa-tile-text">${opt}</span>
        <span class="qa-tile-key">${s.key}</span>
      </button>
    `;
  }).join('');

  const barEl = document.getElementById('qa-solo-timer-bar');
  if (barEl) {
    barEl.style.transition = 'none';
    barEl.style.width = '100%';
    void barEl.offsetWidth;
    barEl.style.transition = 'width 0.9s linear';
  }

  updateQaSoloTimerUI();
  qaState.timerInterval = setInterval(() => {
    qaState.remainingSec--;
    if (qaState.remainingSec <= 5 && qaState.remainingSec > 0) {
      playQaSound('tick');
    }
    updateQaSoloTimerUI();
    if (qaState.remainingSec <= 0) {
      clearQaTimers();
      submitQaSoloAnswer(-1);
    }
  }, 1000);
}

function updateQaSoloTimerUI() {
  const sec = Math.max(0, qaState.remainingSec);
  const pct = Math.max(0, Math.min(100, (sec / qaState.timePerQuestion) * 100));
  const timerEl = document.getElementById('qa-solo-timer-circle');
  const barEl = document.getElementById('qa-solo-timer-bar');

  if (timerEl) {
    timerEl.innerText = sec;
    timerEl.classList.toggle('urgent', sec <= 5);
  }
  if (barEl) {
    barEl.style.width = `${pct}%`;
    barEl.style.background = sec <= 5
      ? 'linear-gradient(90deg, #ef4444, #f97316)'
      : 'linear-gradient(90deg, #38bdf8, #a855f7, #f43f5e)';
  }
}

function submitQaSoloAnswer(selectedIdx) {
  if (qaState.answeredCurrent) return;
  qaState.answeredCurrent = true;
  clearQaTimers();

  const q = qaState.questions[qaState.currentIndex];
  if (!q) return;

  const isTimeout = selectedIdx === -1;
  const isCorrect = selectedIdx === q.correctIndex;
  const elapsedSec = Math.min(qaState.timePerQuestion, (Date.now() - qaState.questionStartMs) / 1000);

  let pointsEarned = 0;
  if (isCorrect) {
    qaState.correctCount++;
    qaState.streak++;
    if (qaState.streak > qaState.maxStreak) qaState.maxStreak = qaState.streak;

    // Kahoot-style Speed Bonus (500 base + up to 500 speed bonus) + Streak Bonus (+100 per streak!)
    const speedRatio = Math.max(0, 1 - elapsedSec / qaState.timePerQuestion);
    const speedPoints = Math.round(500 + speedRatio * 500);
    const streakBonus = Math.min(500, (qaState.streak - 1) * 100);
    pointsEarned = speedPoints + streakBonus;
    qaState.score += pointsEarned;
    playQaSound('correct');
  } else {
    qaState.streak = 0;
    playQaSound('wrong');
  }

  // Highlight answer tiles
  q.options.forEach((_, idx) => {
    const btn = document.getElementById(`qa-solo-tile-${idx}`);
    if (!btn) return;
    btn.disabled = true;
    if (idx === q.correctIndex) {
      btn.classList.add('is-correct');
    } else if (idx === selectedIdx) {
      btn.classList.add('is-wrong');
    } else {
      btn.classList.add('is-dimmed');
    }
  });

  document.getElementById('qa-solo-score-display').innerText = `${qaState.score.toLocaleString()} คะแนน`;

  const feedbackBox = document.getElementById('qa-solo-feedback');
  if (feedbackBox) {
    const isLast = qaState.currentIndex >= qaState.questions.length - 1;
    feedbackBox.style.display = 'flex';
    feedbackBox.className = `qa-feedback-banner ${isCorrect ? 'correct' : 'wrong'}`;
    feedbackBox.innerHTML = `
      <div style="flex:1; min-width:220px;">
        <div style="font-size:1.05rem; font-weight:900; margin-bottom:2px;">
          ${isCorrect
            ? `🎉 ถูกต้อง! +${pointsEarned.toLocaleString()} คะแนน ${qaState.streak >= 2 ? `(🔥 Combo x${qaState.streak})` : ''}`
            : (isTimeout ? '⏰ หมดเวลาแล้ว!' : '❌ ยังไม่ถูกนะ ลองจำเฉลยไว้เลย!')}
        </div>
        <div style="font-size:0.86rem; opacity:0.95;">💡 ${q.explain}</div>
      </div>
      <button type="button" class="btn btn-sm" onclick="nextQaSoloQuestion()" style="background:#ffffff; color:#0f172a; border:none; border-radius:10px; font-weight:900; padding:8px 18px; font-size:0.9rem; flex-shrink:0;">
        ${isLast ? '🏆 ดูสรุปผลคะแนน' : 'ข้อถัดไป →'}
      </button>
    `;
  }
}

function nextQaSoloQuestion() {
  qaState.currentIndex++;
  if (qaState.currentIndex >= qaState.questions.length) {
    finishQaSoloGame();
  } else {
    renderQaSoloQuestion();
  }
}

function finishQaSoloGame() {
  clearQaTimers();
  playQaSound('fanfare');

  const total = qaState.questions.length || 1;
  const accuracy = Math.round((qaState.correctCount / total) * 100);

  // Save personal best to Firebase Hall of Fame
  const playerId = getQaPlayerId();
  const prev = qaState.allScores[playerId];
  if (!prev || qaState.score >= (prev.bestScore || 0)) {
    const record = {
      id: playerId,
      name: currentUser?.name || 'ผู้เล่น',
      classLevel: (currentUser?.classLevel || (currentUser?.role === 'student' ? 'นักเรียน' : 'คุณครู')).trim(),
      avatar: qaState.selectedAvatar,
      bestScore: Math.max(qaState.score, prev?.bestScore || 0),
      bestAccuracy: Math.max(accuracy, prev?.bestAccuracy || 0),
      bestStreak: Math.max(qaState.maxStreak, prev?.bestStreak || 0),
      gamesPlayed: (prev?.gamesPlayed || 0) + 1,
      updatedAt: new Date().toISOString()
    };
    if (typeof saveData === 'function') {
      saveData(`quiz_arena_scores/${playerId}`, record);
    }
  }

  showQaScreen('solo_result');

  const rankTitle = accuracy >= 90 ? '👑 สุดยอดปรมาจารย์ไอที!' : (accuracy >= 70 ? '🌟 เก่งมาก! มือโปรตัวจริง' : (accuracy >= 50 ? '👍 ทำได้ดี! ฝึกเพิ่มอีกนิด' : '💪 สู้ต่อไป! ลองเล่นอีกครั้งนะ'));
  document.getElementById('qa-result-avatar').innerText = getQaAvatarEmoji(qaState.selectedAvatar);
  document.getElementById('qa-result-title').innerText = rankTitle;
  document.getElementById('qa-result-score').innerText = qaState.score.toLocaleString();
  document.getElementById('qa-result-correct').innerText = `${qaState.correctCount} / ${total} ข้อ (${accuracy}%)`;
  document.getElementById('qa-result-streak').innerText = `🔥 สูงสุด ${qaState.maxStreak} ข้อติด`;
}

function backToQaHub() {
  clearQaTimers();
  detachQaRoomListener();
  showQaScreen('hub');
  renderQaHubLeaderboard();
  renderQaActiveRoomsStrip();
}

/* =============================================================
   MODE 2: LIVE CLASSROOM 6-DIGIT PIN ROOM (TATUGA / KAHOOT HOST & JOIN)
============================================================= */
function detachQaRoomListener() {
  if (qaState.roomRef) {
    try { qaState.roomRef.off(); } catch (e) {}
    qaState.roomRef = null;
  }
  qaState.activePin = null;
  qaState.roomData = null;
}

function getQaTopicLabel(topicVal) {
  const map = {
    all: 'รวมทุกหมวด (Flowchart + Arduino + เซนเซอร์)',
    algorithm: 'อัลกอริทึม & Flowchart',
    arduino: 'บอร์ด Arduino เบื้องต้น',
    sensors: 'เซนเซอร์ & อุปกรณ์เบื้องต้น'
  };
  return map[topicVal] || map.all;
}

function createQaLiveRoom() {
  if (typeof saveData !== 'function') {
    showPopupWarning('ยังไม่เชื่อมต่อฐานข้อมูล', 'กรุณารอการเชื่อมต่อ Firebase สักครู่แล้วลองใหม่');
    return;
  }

  const topicEl = document.getElementById('qa-topic-select');
  const countEl = document.getElementById('qa-count-select');
  const timeEl = document.getElementById('qa-time-select');

  const topic = topicEl ? topicEl.value : 'all';
  const count = countEl ? Number(countEl.value) || 15 : 15;
  const timeSec = timeEl ? Number(timeEl.value) || 15 : 15;

  const pin = String(Math.floor(100000 + Math.random() * 900000));
  const deck = buildQaQuestionDeck(topic, count);

  const roomObj = {
    pin,
    hostId: getQaPlayerId(),
    hostName: currentUser?.name || 'คุณครูผู้สอน',
    topic,
    topicLabel: getQaTopicLabel(topic),
    timePerQuestion: timeSec,
    phase: 'lobby', // 'lobby' | 'question' | 'reveal' | 'podium' | 'ended'
    currentIndex: 0,
    questionStartedAt: 0,
    questions: deck,
    players: {},
    createdAt: Date.now()
  };

  saveData(`quiz_arena_rooms/${pin}`, roomObj).then(() => {
    playQaSound('fanfare');
    subscribeQaLiveRoom(pin, 'live_host');
  });
}

function joinQaLiveRoomFromInput() {
  const input = document.getElementById('qa-pin-input');
  const rawPin = (input ? input.value : '').replace(/\D/g, '').trim();
  if (rawPin.length !== 6) {
    showPopupWarning('กรุณากรอกรหัสห้อง 6 หลัก', 'พิมพ์ตัวเลขรหัส PIN 6 หลักที่คุณครูแสดงบนหน้าจอ');
    return;
  }
  joinQaLiveRoomByPin(rawPin);
}

function joinQaLiveRoomByPin(pin) {
  if (!db) {
    showPopupWarning('ยังไม่เชื่อมต่อ Firebase', 'กรุณาลองใหม่อีกครั้ง');
    return;
  }

  db.ref(`quiz_arena_rooms/${pin}`).once('value').then(snap => {
    const room = snap.val();
    if (!room || room.phase === 'ended') {
      showPopupError('ไม่พบห้องแข่งสดนี้', `รหัส PIN ${pin} ยังไม่เปิด หรือจบการแข่งขันไปแล้ว`);
      return;
    }

    const myId = getQaPlayerId();
    const existing = room.players?.[myId];
    const playerObj = existing ? {
      ...existing,
      avatar: qaState.selectedAvatar
    } : {
      id: myId,
      name: currentUser?.name || 'นักเรียน',
      classLevel: (currentUser?.classLevel || 'ห้องเรียน').trim(),
      avatar: qaState.selectedAvatar,
      score: 0,
      streak: 0,
      correctCount: 0,
      answers: {}
    };

    saveData(`quiz_arena_rooms/${pin}/players/${myId}`, playerObj).then(() => {
      playQaSound('pop');
      qaState.playerAnsweredQIdx = -1;
      subscribeQaLiveRoom(pin, 'live_player');
    });
  });
}

function subscribeQaLiveRoom(pin, mode) {
  detachQaRoomListener();
  qaState.activePin = pin;
  showQaScreen(mode);

  qaState.roomRef = listenToData(`quiz_arena_rooms/${pin}`, (data) => {
    if (!data || data.phase === 'ended') {
      if (mode === 'live_player' && qaState.isActiveView) {
        showPopupSuccess('จบการแข่งขันแล้ว', 'คุณครูได้ปิดห้องแข่งสดเรียบร้อยแล้ว');
        backToQaHub();
      }
      return;
    }
    qaState.roomData = data;
    if (mode === 'live_host') {
      renderQaHostView();
    } else {
      renderQaPlayerView();
    }
  });
}

/* --- HOST CONTROLLER (PROJECTOR SCREEN) --- */
function renderQaHostView() {
  const room = qaState.roomData;
  if (!room) return;

  const container = document.getElementById('qa-host-stage');
  if (!container) return;

  const players = Object.values(room.players || {});
  const sortedPlayers = [...players].sort((a, b) => (b.score || 0) - (a.score || 0));

  if (room.phase === 'lobby') {
    clearQaTimers();
    const pinFormatted = `${room.pin.slice(0, 3)} ${room.pin.slice(3)}`;
    container.innerHTML = `
      <div class="qa-host-lobby">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:16px;">
          <span class="badge badge-purple" style="font-size:0.86rem; padding:6px 14px; font-weight:800;">
            🏟️ ห้องแข่งสด (Live Quiz Room) • ${room.topicLabel}
          </span>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" onclick="spinQaTatugaRandomStudent()" style="background:linear-gradient(135deg, #f59e0b, #ea580c); color:#fff; border:none; border-radius:10px; font-weight:800; padding:6px 14px;">
              <i class="fa-solid fa-dice"></i> สุ่มชื่อนักเรียน (สไตล์ทาทูก้า)
            </button>
            <button type="button" class="btn btn-sm btn-danger" onclick="closeQaLiveRoom()" style="border-radius:10px; font-weight:800;">
              <i class="fa-solid fa-xmark"></i> ปิดห้อง
            </button>
          </div>
        </div>

        <div class="qa-pin-hero-box">
          <div style="font-size:0.95rem; font-weight:700; color:#cbd5e1; letter-spacing:0.5px;">ให้นักเรียนเข้าเมนู "เกมตอบคำถาม Quiz Show" แล้วกรอกรหัส PIN นี้</div>
          <div class="qa-pin-digits">${pinFormatted}</div>
          <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap; margin-top:8px;">
            <span class="badge badge-blue" style="font-size:0.86rem; padding:5px 12px;">📝 จำนวน ${(room.questions || []).length} ข้อ</span>
            <span class="badge badge-yellow" style="font-size:0.86rem; padding:5px 12px;">⏱️ ข้อละ ${room.timePerQuestion || 15} วินาที</span>
            <span class="badge badge-green" style="font-size:0.86rem; padding:5px 12px;">👥 เข้าร่วมแล้ว ${players.length} คน</span>
          </div>
        </div>

        <div style="margin:18px 0;">
          <div style="font-weight:800; color:#e2e8f0; margin-bottom:10px; font-size:0.95rem;">
            รายชื่อผู้เข้าแข่งขันในห้อง (${players.length} คน):
          </div>
          <div class="qa-lobby-players-grid">
            ${players.length > 0
              ? players.map(p => `
                  <div class="qa-player-pill">
                    <span style="font-size:1.35rem;">${getQaAvatarEmoji(p.avatar)}</span>
                    <span style="font-weight:800; color:#fff;">${p.name}</span>
                  </div>
                `).join('')
              : `<div style="color:#94a3b8; font-size:0.9rem; padding:16px;">กำลังรอนักเรียนกรอกรหัส PIN ${pinFormatted} เพื่อเข้าร่วม...</div>`
            }
          </div>
        </div>

        <div style="text-align:center; margin-top:20px;">
          <button type="button" class="qa-btn-big-start" onclick="hostStartQaQuestion(0)">
            <i class="fa-solid fa-play"></i> เริ่มการแข่งขันเลย! (${players.length} คน)
          </button>
        </div>
      </div>
    `;
    return;
  }

  if (room.phase === 'question') {
    const q = (room.questions || [])[room.currentIndex];
    if (!q) return;
    const total = (room.questions || []).length;
    const answeredCount = players.filter(p => p.answers && p.answers[room.currentIndex] !== undefined).length;
    const timeLimit = room.timePerQuestion || 15;
    const elapsed = Math.floor((Date.now() - (room.questionStartedAt || Date.now())) / 1000);
    const remain = Math.max(0, timeLimit - elapsed);

    const shapes = [
      { icon: '▲', cls: 'qa-tile-red' },
      { icon: '◆', cls: 'qa-tile-blue' },
      { icon: '●', cls: 'qa-tile-yellow' },
      { icon: '■', cls: 'qa-tile-green' }
    ];

    container.innerHTML = `
      <div class="qa-host-question-screen">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="badge badge-yellow" style="font-size:0.9rem; padding:5px 12px; font-weight:900;">ข้อที่ ${room.currentIndex + 1} / ${total}</span>
            <span class="badge badge-purple" style="font-size:0.84rem; padding:5px 12px;">${q.cat}</span>
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <span class="badge badge-green" style="font-size:0.92rem; padding:6px 14px; font-weight:900;">
              ✅ ตอบแล้ว ${answeredCount} / ${players.length} คน
            </span>
            <div id="qa-host-timer-circle" class="qa-timer-circle ${remain <= 5 ? 'urgent' : ''}">${remain}</div>
            <button type="button" class="btn btn-sm btn-warning" onclick="hostRevealQaAnswer()" style="border-radius:10px; font-weight:800; color:#0f172a;">
              เฉลยทันที →
            </button>
            <button type="button" class="btn btn-sm btn-danger" onclick="closeQaLiveRoom()" style="border-radius:10px; font-weight:800;">
              <i class="fa-solid fa-xmark"></i> ปิดห้อง
            </button>
          </div>
        </div>

        <div class="qa-question-card-big">${q.question}</div>

        <div class="qa-tiles-grid" style="margin-top:16px;">
          ${q.options.map((opt, idx) => `
            <div class="qa-answer-tile ${shapes[idx % 4].cls}" style="cursor:default;">
              <span class="qa-tile-shape">${shapes[idx % 4].icon}</span>
              <span class="qa-tile-text">${opt}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    // Start local host countdown ticker
    clearQaTimers();
    qaState.hostTimerInterval = setInterval(() => {
      const nowElapsed = Math.floor((Date.now() - (qaState.roomData?.questionStartedAt || Date.now())) / 1000);
      const left = Math.max(0, timeLimit - nowElapsed);
      const tEl = document.getElementById('qa-host-timer-circle');
      if (tEl) {
        tEl.innerText = left;
        tEl.classList.toggle('urgent', left <= 5);
      }
      if (left <= 5 && left > 0) playQaSound('tick');
      if (left <= 0) {
        clearQaTimers();
        hostRevealQaAnswer();
      }
    }, 1000);
    return;
  }

  if (room.phase === 'reveal') {
    clearQaTimers();
    const q = (room.questions || [])[room.currentIndex];
    const total = (room.questions || []).length;
    const isLast = room.currentIndex >= total - 1;
    const counts = [0, 0, 0, 0];
    players.forEach(p => {
      const ans = p.answers?.[room.currentIndex];
      if (ans && ans.choice >= 0 && ans.choice < 4) counts[ans.choice]++;
    });

    const shapes = [
      { icon: '▲', cls: 'qa-tile-red' },
      { icon: '◆', cls: 'qa-tile-blue' },
      { icon: '●', cls: 'qa-tile-yellow' },
      { icon: '■', cls: 'qa-tile-green' }
    ];

    container.innerHTML = `
      <div class="qa-host-reveal-screen">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
          <span class="badge badge-green" style="font-size:0.9rem; padding:6px 14px; font-weight:900;">✅ เฉลยข้อที่ ${room.currentIndex + 1} / ${total}</span>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <button type="button" class="qa-btn-big-start" style="padding:9px 22px; font-size:0.95rem;" onclick="${isLast ? 'hostFinishQaPodium()' : `hostStartQaQuestion(${room.currentIndex + 1})`}">
              ${isLast ? '🏆 แสดงโพเดียมผู้ชนะ Top 3!' : 'ข้อถัดไป →'}
            </button>
            <button type="button" class="btn btn-sm btn-danger" onclick="closeQaLiveRoom()" style="border-radius:10px; font-weight:800; padding:9px 14px;">
              <i class="fa-solid fa-xmark"></i> ปิดห้อง
            </button>
          </div>
        </div>

        <div class="qa-question-card-big" style="font-size:1.15rem; padding:14px 18px;">${q.question}</div>
        <div style="background:rgba(16,185,129,0.16); border:1.5px solid #10b981; border-radius:12px; padding:10px 14px; margin:10px 0; color:#d1fae5; font-size:0.92rem; font-weight:700;">
          💡 คำตอบที่ถูกต้อง: <strong>${q.options[q.correctIndex]}</strong> — ${q.explain}
        </div>

        <div class="qa-tiles-grid" style="margin-bottom:16px;">
          ${q.options.map((opt, idx) => `
            <div class="qa-answer-tile ${shapes[idx % 4].cls} ${idx === q.correctIndex ? 'is-correct' : 'is-dimmed'}" style="cursor:default; padding:12px 16px;">
              <span class="qa-tile-shape">${shapes[idx % 4].icon}</span>
              <span class="qa-tile-text">${opt}</span>
              <span class="badge" style="background:rgba(0,0,0,0.45); color:#fff; font-weight:900;">${counts[idx]} คน</span>
            </div>
          `).join('')}
        </div>

        <div style="background:rgba(15,23,42,0.75); border:1px solid #334155; border-radius:14px; padding:12px 16px;">
          <div style="font-weight:900; color:#fde047; margin-bottom:8px;">🏆 อันดับคะแนนสด (Top 5)</div>
          ${sortedPlayers.slice(0, 5).map((p, i) => `
            <div style="display:flex; justify-content:space-between; align-items:center; padding:6px 10px; background:rgba(30,41,59,0.8); border-radius:9px; margin-bottom:5px;">
              <span style="font-weight:800; color:#fff;">${i === 0 ? '🥇' : (i === 1 ? '🥈' : (i === 2 ? '🥉' : `#${i + 1}`))} ${getQaAvatarEmoji(p.avatar)} ${p.name}</span>
              <span style="font-weight:900; color:#fde047;">${(p.score || 0).toLocaleString()} คะแนน</span>
            </div>
          `).join('') || '<div style="color:#94a3b8;">ยังไม่มีผู้เล่น</div>'}
        </div>
      </div>
    `;
    return;
  }

  if (room.phase === 'podium') {
    clearQaTimers();
    const top3 = sortedPlayers.slice(0, 3);
    container.innerHTML = `
      <div class="qa-podium-screen">
        <div style="text-align:center; margin-bottom:20px;">
          <span class="badge badge-yellow" style="font-size:0.9rem; padding:6px 16px; font-weight:900;">🎉 สรุปผลการแข่งขันสด</span>
          <h2 style="font-size:1.85rem; font-weight:900; color:#fff; margin:8px 0 4px;">🏆 โพเดียมสุดยอดผู้ชนะ Quiz Show!</h2>
        </div>

        <div class="qa-podium-grid">
          ${top3[1] ? `
            <div class="qa-podium-col rank-2">
              <div style="font-size:2.4rem;">${getQaAvatarEmoji(top3[1].avatar)}</div>
              <div style="font-weight:900; color:#fff; font-size:1rem;">${top3[1].name}</div>
              <div style="font-weight:800; color:#e2e8f0; font-size:0.86rem;">${(top3[1].score || 0).toLocaleString()} pts</div>
              <div class="qa-podium-bar bar-2">🥈 2</div>
            </div>` : ''}
          ${top3[0] ? `
            <div class="qa-podium-col rank-1">
              <div style="font-size:3rem;">👑 ${getQaAvatarEmoji(top3[0].avatar)}</div>
              <div style="font-weight:900; color:#fde047; font-size:1.15rem;">${top3[0].name}</div>
              <div style="font-weight:900; color:#fff; font-size:0.95rem;">${(top3[0].score || 0).toLocaleString()} pts</div>
              <div class="qa-podium-bar bar-1">🥇 1</div>
            </div>` : ''}
          ${top3[2] ? `
            <div class="qa-podium-col rank-3">
              <div style="font-size:2.2rem;">${getQaAvatarEmoji(top3[2].avatar)}</div>
              <div style="font-weight:900; color:#fff; font-size:0.95rem;">${top3[2].name}</div>
              <div style="font-weight:800; color:#fde68a; font-size:0.84rem;">${(top3[2].score || 0).toLocaleString()} pts</div>
              <div class="qa-podium-bar bar-3">🥉 3</div>
            </div>` : ''}
        </div>

        <div style="text-align:center; margin-top:24px; display:flex; justify-content:center; gap:10px; flex-wrap:wrap;">
          <button type="button" class="qa-btn-big-start" onclick="closeQaLiveRoom()">
            <i class="fa-solid fa-house"></i> จบเกมและกลับหน้าหลัก
          </button>
        </div>
      </div>
    `;
  }
}

function hostStartQaQuestion(qIndex) {
  if (!qaState.activePin) return;
  updateData(`quiz_arena_rooms/${qaState.activePin}`, {
    phase: 'question',
    currentIndex: qIndex,
    questionStartedAt: Date.now()
  });
}

function hostRevealQaAnswer() {
  if (!qaState.activePin) return;
  playQaSound('correct');
  updateData(`quiz_arena_rooms/${qaState.activePin}`, {
    phase: 'reveal'
  });
}

function hostFinishQaPodium() {
  if (!qaState.activePin || !qaState.roomData) return;
  playQaSound('fanfare');
  // Save top players' scores to global Hall of Fame too
  const totalQ = (qaState.roomData.questions || []).length || 1;
  Object.values(qaState.roomData.players || {}).forEach(p => {
    const prev = qaState.allScores[p.id];
    const acc = Math.round(((p.correctCount || 0) / totalQ) * 100);
    if (!prev || (p.score || 0) > (prev.bestScore || 0)) {
      saveData(`quiz_arena_scores/${p.id}`, {
        id: p.id,
        name: p.name,
        classLevel: p.classLevel || 'ห้องเรียน',
        avatar: p.avatar || 'turtle',
        bestScore: p.score || 0,
        bestAccuracy: acc,
        bestStreak: p.streak || 0,
        gamesPlayed: (prev?.gamesPlayed || 0) + 1,
        updatedAt: new Date().toISOString()
      });
    }
  });

  updateData(`quiz_arena_rooms/${qaState.activePin}`, {
    phase: 'podium'
  });
}

function closeQaLiveRoom() {
  const pin = qaState.activePin;
  if (pin && typeof updateData === 'function') {
    updateData(`quiz_arena_rooms/${pin}`, { phase: 'ended' }).then(() => {
      setTimeout(() => {
        try { if (db) db.ref(`quiz_arena_rooms/${pin}`).remove(); } catch (e) {}
      }, 1200);
    });
  }
  backToQaHub();
}

function spinQaTatugaRandomStudent() {
  const players = Object.values(qaState.roomData?.players || {});
  if (players.length === 0) {
    showPopupWarning('ยังไม่มีนักเรียนในห้อง', 'รอนักเรียนกรอกรหัส PIN เข้าห้องก่อนนะ');
    return;
  }
  playQaSound('fanfare');
  const winner = players[Math.floor(Math.random() * players.length)];
  Swal.fire({
    title: '🎲 ผู้โชคดีจากวงล้อทาทูก้า!',
    html: `
      <div style="font-size:4rem; margin:10px 0;">${getQaAvatarEmoji(winner.avatar)}</div>
      <div style="font-size:1.55rem; font-weight:900; color:#4f46e5;">${winner.name}</div>
      <div style="font-size:0.92rem; color:#64748b; margin-top:6px;">(${winner.classLevel || 'ห้องเรียน'}) เตรียมตัวตอบคำถามพิเศษ!</div>
    `,
    confirmButtonText: 'เยี่ยมมาก! ปิดหน้าต่าง',
    confirmButtonColor: '#7c3aed'
  });
}

/* --- STUDENT LIVE PLAYER SCREEN --- */
function renderQaPlayerView() {
  const room = qaState.roomData;
  const container = document.getElementById('qa-player-stage');
  if (!room || !container) return;

  const myId = getQaPlayerId();
  const me = room.players?.[myId] || { name: currentUser?.name || 'ผู้เล่น', score: 0, streak: 0, avatar: qaState.selectedAvatar };
  const sorted = Object.values(room.players || {}).sort((a, b) => (b.score || 0) - (a.score || 0));
  const myRank = Math.max(1, sorted.findIndex(p => p.id === myId) + 1);

  if (room.phase === 'lobby') {
    container.innerHTML = `
      <div style="text-align:center; padding:34px 16px;">
        <div style="font-size:4.2rem; margin-bottom:10px; animation: rpgMonsterBob 1.5s infinite;">${getQaAvatarEmoji(me.avatar)}</div>
        <h2 style="color:#fff; font-weight:900; font-size:1.6rem;">เข้าห้อง PIN ${room.pin} สำเร็จแล้ว!</h2>
        <p style="color:#cbd5e1; font-size:1rem; margin:8px 0 18px;">สวัสดี <strong>${me.name}</strong> • รอคุณครูกดเริ่มเกมบนหน้าจอใหญ่ได้เลย!</p>
        <div style="display:inline-flex; gap:10px; flex-wrap:wrap; justify-content:center;">
          <span class="badge badge-green" style="font-size:0.9rem; padding:6px 14px;">👥 เพื่อนในห้อง ${sorted.length} คน</span>
          <button type="button" class="btn btn-sm btn-secondary" onclick="backToQaHub()" style="border-radius:10px; font-weight:800;">ออกจากห้อง</button>
        </div>
      </div>
    `;
    return;
  }

  if (room.phase === 'question') {
    const q = (room.questions || [])[room.currentIndex];
    if (!q) return;
    const myAns = me.answers?.[room.currentIndex];

    if (myAns !== undefined || qaState.playerAnsweredQIdx === room.currentIndex) {
      container.innerHTML = `
        <div style="text-align:center; padding:42px 16px;">
          <div style="font-size:3.5rem; margin-bottom:10px;">⚡</div>
          <h3 style="color:#fde047; font-weight:900; font-size:1.45rem;">ส่งคำตอบเรียบร้อยแล้ว!</h3>
          <p style="color:#cbd5e1; font-size:0.95rem;">รอเพื่อนๆ ตอบให้ครบและรอคุณครูเปิดเฉลยสักครู่...</p>
          <span class="badge badge-purple" style="margin-top:10px; font-size:0.88rem; padding:6px 14px;">คะแนนสะสม: ${(me.score || 0).toLocaleString()}</span>
        </div>
      `;
      return;
    }

    const shapes = [
      { icon: '▲', cls: 'qa-tile-red', key: '1' },
      { icon: '◆', cls: 'qa-tile-blue', key: '2' },
      { icon: '●', cls: 'qa-tile-yellow', key: '3' },
      { icon: '■', cls: 'qa-tile-green', key: '4' }
    ];

    container.innerHTML = `
      <div>
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
          <span class="badge badge-yellow" style="font-size:0.88rem; font-weight:900;">ข้อที่ ${room.currentIndex + 1} / ${(room.questions || []).length}</span>
          <span class="badge badge-purple" style="font-size:0.86rem; font-weight:800;">${getQaAvatarEmoji(me.avatar)} ${me.name} • ${(me.score || 0).toLocaleString()} คะแนน</span>
        </div>
        <div class="qa-question-card-big" style="font-size:1.18rem; padding:16px;">${q.question}</div>
        <div class="qa-tiles-grid" style="margin-top:14px;">
          ${q.options.map((opt, idx) => `
            <button type="button" class="qa-answer-tile ${shapes[idx % 4].cls}" onclick="submitQaLiveAnswer(${idx})">
              <span class="qa-tile-shape">${shapes[idx % 4].icon}</span>
              <span class="qa-tile-text">${opt}</span>
              <span class="qa-tile-key">${shapes[idx % 4].key}</span>
            </button>
          `).join('')}
        </div>
      </div>
    `;
    return;
  }

  if (room.phase === 'reveal') {
    const q = (room.questions || [])[room.currentIndex];
    const myAns = me.answers?.[room.currentIndex];
    const isCorrect = myAns && myAns.isCorrect;

    container.innerHTML = `
      <div style="text-align:center; padding:26px 14px;">
        <div style="font-size:3.6rem; margin-bottom:6px;">${isCorrect ? '🎉' : '💡'}</div>
        <h2 style="font-weight:900; color:${isCorrect ? '#34d399' : '#fca5a5'}; font-size:1.6rem;">
          ${isCorrect ? `ถูกต้อง! +${(myAns.points || 0).toLocaleString()} คะแนน` : (myAns ? 'ตอบยังไม่ถูก ข้อหน้าเอาใหม่นะ!' : '⏰ ตอบไม่ทันเวลา')}
        </h2>
        <div style="background:rgba(15,23,42,0.8); border:1px solid #334155; border-radius:12px; padding:12px 16px; max-width:560px; margin:12px auto; color:#e2e8f0; font-size:0.92rem;">
          ✅ เฉลย: <strong style="color:#fde047;">${q.options[q.correctIndex]}</strong><br>
          <span style="color:#94a3b8;">${q.explain}</span>
        </div>
        <div style="display:inline-flex; gap:10px; flex-wrap:wrap; justify-content:center; margin-top:8px;">
          <span class="badge badge-yellow" style="font-size:0.95rem; padding:6px 14px; font-weight:900;">คะแนนรวม: ${(me.score || 0).toLocaleString()}</span>
          <span class="badge badge-blue" style="font-size:0.95rem; padding:6px 14px; font-weight:900;">อันดับปัจจุบัน: #${myRank} / ${sorted.length}</span>
        </div>
      </div>
    `;
    return;
  }

  if (room.phase === 'podium') {
    playQaSound('fanfare');
    container.innerHTML = `
      <div style="text-align:center; padding:32px 16px;">
        <div style="font-size:4.2rem; margin-bottom:8px;">${myRank === 1 ? '👑' : (myRank <= 3 ? '🏆' : '🎉')} ${getQaAvatarEmoji(me.avatar)}</div>
        <h2 style="color:#fde047; font-weight:900; font-size:1.75rem;">จบการแข่งขัน! คุณได้อันดับ #${myRank}</h2>
        <p style="color:#fff; font-size:1.25rem; font-weight:800; margin:8px 0;">คะแนนรวม ${(me.score || 0).toLocaleString()} คะแนน</p>
        <p style="color:#94a3b8; font-size:0.9rem;">ตอบถูก ${me.correctCount || 0} / ${(room.questions || []).length} ข้อ</p>
        <button type="button" class="qa-btn-big-start" style="margin-top:16px;" onclick="backToQaHub()">
          <i class="fa-solid fa-house"></i> กลับหน้าหลัก Quiz Show
        </button>
      </div>
    `;
  }
}

function submitQaLiveAnswer(choiceIdx) {
  const room = qaState.roomData;
  if (!room || room.phase !== 'question' || !qaState.activePin) return;
  if (qaState.playerAnsweredQIdx === room.currentIndex) return;

  const q = (room.questions || [])[room.currentIndex];
  if (!q) return;

  qaState.playerAnsweredQIdx = room.currentIndex;
  const myId = getQaPlayerId();
  const me = room.players?.[myId] || { score: 0, streak: 0, correctCount: 0 };

  const isCorrect = choiceIdx === q.correctIndex;
  const timeLimit = room.timePerQuestion || 15;
  const elapsed = Math.min(timeLimit, Math.max(0, (Date.now() - (room.questionStartedAt || Date.now())) / 1000));

  let points = 0;
  let nextStreak = 0;
  let nextCorrect = me.correctCount || 0;
  if (isCorrect) {
    nextStreak = (me.streak || 0) + 1;
    nextCorrect++;
    const speedRatio = Math.max(0, 1 - elapsed / timeLimit);
    points = Math.round(500 + speedRatio * 500) + Math.min(500, (nextStreak - 1) * 100);
    playQaSound('correct');
  } else {
    playQaSound('wrong');
  }

  const nextScore = (me.score || 0) + points;
  updateData(`quiz_arena_rooms/${qaState.activePin}/players/${myId}`, {
    score: nextScore,
    streak: nextStreak,
    correctCount: nextCorrect
  });
  saveData(`quiz_arena_rooms/${qaState.activePin}/players/${myId}/answers/${room.currentIndex}`, {
    choice: choiceIdx,
    isCorrect,
    points,
    answeredAt: Date.now()
  });

  renderQaPlayerView();
}
