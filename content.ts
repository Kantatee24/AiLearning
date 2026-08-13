export interface ContentSection {
  title: string;
  subtitle: string;
  icon: string;
  color: string; // Tailwind color string
  items: {
    heading: string;
    description: string;
    badge?: string;
    iconName?: string;
    highlight?: boolean;
  }[];
}

export const TAB1_CONTENT = {
  title: "เนื้อหาแท็ปที่ 1: AI (ปัญญาประดิษฐ์ในชีวิตประจำวัน)",
  description: "เรียนรู้ความหมาย โครงสร้าง และบทบาทของ AI ที่แฝงอยู่ในอุปกรณ์และแอปพลิเคชันรอบตัวนักเรียน ปวช.1 ทุกคน",
  sections: [
    {
      title: "1. ปัญญาประดิษฐ์ (AI) คืออะไร?",
      subtitle: "เข้าใจความหมายพื้นฐานแบบง่ายๆ",
      icon: "Brain",
      color: "from-amber-500 to-orange-500",
      items: [
        {
          heading: "ความหมายของ AI",
          description: "AI (Artificial Intelligence) หรือ ปัญญาประดิษฐ์ คือ ระบบซอฟต์แวร์คอมพิวเตอร์ที่ได้รับการออกแบบมาให้มีความฉลาด สามารถเรียนรู้ วิเคราะห์ และประมวลผลข้อมูลเพื่อตัดสินใจแทนมนุษย์ในเรื่องต่างๆ ได้อย่างรวดเร็วและแม่นยำ",
          badge: "แนวคิดหลัก",
          highlight: true
        },
        {
          heading: "การทำงานเบื้องหลัง",
          description: "AI อาศัยชุดข้อมูลขนาดใหญ่ (Big Data) และอัลกอริทึมการเรียนรู้ (Machine Learning / Deep Learning) ในการหาจดจำรูปแบบ (Pattern) และทำความเข้าใจพฤติกรรมของมนุษย์",
          badge: "เทคโนโลยี"
        }
      ]
    },
    {
      title: "2. ตัวอย่าง AI ในชีวิตประจำวันรอบตัวเรา",
      subtitle: "แอปพลิเคชันและอุปกรณ์ที่เราใช้งานเป็นประจำ",
      icon: "Smartphone",
      color: "from-orange-500 to-rose-500",
      items: [
        {
          heading: "การสแกนใบหน้าปลดล็อกเครื่อง (Face ID)",
          description: "ใช้คอมพิวเตอร์วิสัยทัศน์ (Computer Vision) วิเคราะห์จุดเด่นบนใบหน้า เช่น ระยะห่างดวงตา โครงหน้า เพื่อยืนยันตัวตนอย่างปลอดภัย",
          badge: "ความปลอดภัย",
          iconName: "ScanFace"
        },
        {
          heading: "ระบบแนะนำบน YouTube, TikTok & Netflix",
          description: "อัลกอริทึมวิเคราะห์วิดีโอที่คุณเคยดู ระยะเวลาที่ชม แล้วคัดสรรวิดีโอที่มีเนื้อหาที่คุณน่าจะสนใจขึ้นมาแสดงที่หน้าแรกอัตโนมัติ",
          badge: "ความบันเทิง",
          iconName: "Video"
        },
        {
          heading: "ผู้ช่วยสั่งงานด้วยเสียง (Siri, Google Assistant)",
          description: "ประมวลผลคำสั่งเสียงพูดของมนุษย์ (Speech-to-Text) แล้วแปลความหมายเพื่อตั้งนาฬิกาปลุก เปิดเพลง หรือค้นหาข้อมูลทันที",
          badge: "ผู้ช่วยอัจฉริยะ",
          iconName: "Mic"
        },
        {
          heading: "กล้องถ่ายภาพอัจฉริยะ (AI Camera)",
          description: "ช่วยแยกแยะฉากว่ากำลังถ่ายภาพคน อาหาร วิว หรือเอกสาร เพื่อปรับแสง สี ความคมชัดให้ออกมาสวยงามสมบูรณ์แบบ",
          badge: "การถ่ายภาพ",
          iconName: "Camera"
        },
        {
          heading: "แผนที่และการเดินทาง (Google Maps)",
          description: "นำข้อมูลการเคลื่อนที่ของผู้ใช้ถนนทุกคนมาประมวลผลการจราจรแบบ Real-time และแนะนำเส้นทางที่รวดเร็วที่สุด",
          badge: "การเดินทาง",
          iconName: "MapPin"
        }
      ]
    }
  ]
};

export const TAB2_CONTENT = {
  title: "เนื้อหาแท็ปที่ 2: บอกวิธีการพร้อม AI (เทคนิคการประยุกต์ใช้งานจริง)",
  description: "วิธีการใช้งาน AI อย่างมีประสิทธิภาพ พร้อมเทคนิคการเขียน Prompt สั่งงาน AI ให้ได้ผลลัพธ์ตรงใจที่สุด สำหรับสายอาชีวะ ปวช.",
  youtubeEmbedUrl: "https://www.youtube.com/embed/ZgaGCg4-bsg?si=42zPwcLo5ZJzHFPq",
  steps: [
    {
      stepNumber: "01",
      title: "กำหนดบทบาทให้ AI (Role Definition)",
      description: "บอก AI ว่าให้สวมบทบาทเป็นใคร เช่น 'คุณคือติวเตอร์สอนวิชาคอมพิวเตอร์ระดับ ปวช.' เพื่อให้ AI ใช้ระดับภาษาและเน้นเนื้อหาที่ตรงเป้าหมาย",
      icon: "UserCheck",
      color: "bg-orange-500"
    },
    {
      stepNumber: "02",
      title: "ระบุงานหรือคำสั่งให้ชัดเจน (Task Precision)",
      description: "อธิบายสิ่งที่ต้องการให้ทำอย่างเจาะจง เช่น 'ช่วยสรุปเนื้อหาเรื่อง AI ในชีวิตประจำวันเป็น 5 หัวข้อสั้นๆ พร้อมยกตัวอย่าง'",
      icon: "Target",
      color: "bg-amber-500"
    },
    {
      stepNumber: "03",
      title: "ให้ข้อมูลบริบทและข้อจำกัด (Context & Constraints)",
      description: "ให้ข้อมูลเสริม เช่น 'เหมาะสำหรับนักเรียนอายุ 15-16 ปี ใช้ภาษาไทยที่เข้าใจง่าย มีอิโมจิประกอบน่ารัก'",
      icon: "FileText",
      color: "bg-amber-600"
    },
    {
      stepNumber: "04",
      title: "ระบุรูปแบบคำตอบที่ต้องการ (Output Format)",
      description: "กำหนดรูปแบบ เช่น 'แสดงผลในรูปแบบตาราง' หรือ 'เขียนแบ่งเป็นข้อๆ ไม่เกิน 3 บรรทัดต่อข้อ'",
      icon: "LayoutList",
      color: "bg-rose-500"
    },
    {
      stepNumber: "05",
      title: "ตรวจสอบข้อเท็จจริงเสมอ (Fact Checking)",
      description: "นำผลลัพธ์ที่ได้จาก AI ไปเช็กกับตำราเรียน หรือแหล่งอ้างอิงที่น่าเชื่อถือเสมอ เพื่อป้องกันข้อมูลคลาดเคลื่อน",
      icon: "CheckCircle2",
      color: "bg-emerald-500"
    }
  ],
  promptExamples: [
    {
      topic: "การสรุปบทเรียน",
      prompt: "ช่วยสรุปเรื่อง AI ในชีวิตประจำวัน ให้เป็นสไลด์นำเสนอ 5 หน้า สำหรับนักเรียน ปวช.1 เน้นภาษาเข้าใจง่าย",
      tag: "สรุปความรู้"
    },
    {
      topic: "การตั้งคำถามทบทวน",
      prompt: "ช่วยสร้างคำถามปรนัย 3 ข้อ เกี่ยวกับประโยชน์ของ AI Camera พร้อมเฉลยและคำอธิบาย",
      tag: "ทบทวนข้อสอบ"
    },
    {
      topic: "การแต่งประโยคภาษาอังกฤษ",
      prompt: "ช่วยแต่งประโยคอธิบายเกี่ยวกับ AI สั้นๆ เป็นภาษาอังกฤษ พร้อมคำแปลภาษาไทยและคำอ่าน",
      tag: "ฝึกภาษา"
    }
  ]
};
