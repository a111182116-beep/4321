import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plane, 
  MapPin, 
  ChevronRight, 
  ChevronLeft,
  CheckCircle2, 
  ShieldAlert, 
  Wallet,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';

// --- Data ---
const DAYS = [
  {
    num: 1,
    title: "落地清萊，開啟北境旅程",
    subtitle: "Day 1 . 落地清萊，開啟北境旅程",
    description: "抵達清萊後，第一站感受清萊古城的慢節奏與生活感。在鬧區隨心漫步、品嚐道地的北泰美食。",
    todo: [
      "前往第一站酒店辦理入住與收納行李",
      "通萊夜市（Night Bazaar）採購生活用品與當地紀念品",
      "購買泰國本地移動網卡，確保全程網絡暢通",
      "兌換足額泰銖現金，備妥後續行程所需現金"
    ],
    image: "https://images.unsplash.com/photo-1542332213-9b5a5a3fad35?auto=format&fit=crop&q=80&w=800",
    note: "小提示：清萊夜市週六週日晚間會轉變成清萊週日大夜市，形式與平時手工藝精品市集有所不同。"
  },
  {
    num: 2,
    title: "藝術奇境-白廟與藍廟的視覺震撼",
    subtitle: "Day 2 . 藝術奇境-白廟與藍廟的視覺震撼",
    description: "清萊最著名的地標景點。深入解析這兩座當代藝術與佛教文化的巔峰之作。",
    morning: "品嚐道地 Khao Soy Mae Sai 咖哩麵，感受清萊獨有的飲食文化。",
    afternoon: "包車導覽（Songthaew）前往：\n- 白廟（Wat Rong Khun）：由藝術家 Chaloemchai Khositpipat 設計，純白金飾構築成佛國境界。\n- 藍廟（Wat Rong Suea Ten）：深藍色調融合綻金裝飾，呈現不同於白廟的寧靜美學。",
    image: "https://images.unsplash.com/photo-1596403063814-c1044ba9f493?auto=format&fit=crop&q=80&w=800"
  },
  {
    num: 3,
    title: "北進美塞-泰國最北端的邊境小城",
    subtitle: "Day 3 . 北進美塞-泰國最北端的邊境小城",
    description: "上午參觀黑屋博物館，探索以死亡與生命為主題的藝術。下午驅車前往泰國最北端城鎮——美塞。",
    transport: [
      "Local Bus: 約 40b，適合慢車探索",
      "Minivan: 約 100b，路程較快較舒適"
    ],
    items: [
      "黑屋博物館 (Baan Dam Museum): 清萊知名景點，展出多樣骨頭、獸皮藝術。",
      "美塞 (Mae Sai): 泰國最北端的邊境口岸。"
    ],
    reminder: "提示：黑屋博物館展示的是以黑暗與死亡為主題的藝術。下午前往最北端美塞。",
    image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Mae_Sai_Gate.jpg/1200px-Mae_Sai_Gate.jpg"
  },
  {
    num: 4,
    title: "金三角-三國交界的歷史地標",
    subtitle: "Day 4 . 金三角-三國交界的歷史地標",
    description: "在這裡，可以一覽泰、緬、老三國之交口。深入了解此區特殊的歷史與地緣關係。",
    sites: [
      "2000 年金三角大佛: 這裡是地標性的拍照點。",
      "鴉片博物館 (Hall of Opium): 深入了解金三角地區鴉片貿易的歷史與對世界的影響。",
      "坐船至老撾 (寮國) 小島隨性逛逛。"
    ],
    reminder: "提示：登陸老撾島需要辦理手續並繳納上島費。請確保手機處於漫遊或已更換當地 SIM 卡。",
    image: "https://images.unsplash.com/photo-1493976269190-67a57a1779cb?auto=format&fit=crop&q=80&w=800"
  },
  {
    num: 5,
    title: "翠綠時光-跨國前的最後精緻時光",
    subtitle: "Day 5 . 翠綠時光-跨國前的最後精緻時光",
    description: "在正式跨國前，以茶香與綠意做個總結。前往著名的翠峰茶園，享受壯闊的茶山美景。",
    morning: "在翠峰茶園（Choui Fong Tea Plantation）享受慢食早午餐，品味特選綠茶，享受這份南國恬靜。",
    afternoon: "美塞城區漫遊，整理行李，放鬆心情。",
    image: "https://images.unsplash.com/photo-1598214817158-5c1555ca5647?auto=format&fit=crop&q=80&w=800"
  },
  {
    num: 6,
    title: "跨越大其力大橋-正式踏上緬甸土地",
    subtitle: "Day 6 . 跨越大其力大橋-正式踏上緬甸土地",
    description: "這是整趟旅程的高潮——步行跨越泰緬友誼大橋，正式進入緬甸大其力。",
    steps: [
      "08:00 手持出發清單與流程，離開清萊前往邊境大橋",
      "辦理出境泰國手續",
      "步行跨越友誼大橋，進入緬甸境內",
      "辦理入緬手續 (需 eVisa 或落地許可證)",
      "抵達大其力，迎接跨國後的人文深度之旅"
    ],
    image: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Border_Passage_of_Tachileik_Myanmar.jpg"
  }
];

const BUDGET = [
  { item: "機票 (來回)", cost: "12,000 - 15,000", percentage: "40-50%" },
  { item: "住宿 (5晚)", cost: "5,000 - 7,000", percentage: "17-25%" },
  { item: "餐飲", cost: "3,000 - 4,000", percentage: "10-13%" },
  { item: "交通 (包車、巴士)", cost: "2,000 - 3,000", percentage: "7-10%" },
  { item: "景點門票", cost: "1,000 - 1,500", percentage: "3-5%" },
  { item: "購物/雜項", cost: "1,500 - 2,000", percentage: "5-7%" },
  { item: "緊急預備金", cost: "2,000 - 3,000", percentage: "7-10%" },
];

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [direction, setDirection] = useState(0);

  const totalSlides = 11;

  const paginate = (newDirection: number) => {
    const nextVal = currentSlide + newDirection;
    if (nextVal >= 0 && nextVal < totalSlides) {
      setDirection(newDirection);
      setCurrentSlide(nextVal);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') paginate(1);
      if (e.key === 'ArrowLeft' || e.key === 'PageUp') paginate(-1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlide]);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  return (
    <div className="h-screen w-full bg-brand-bg overflow-hidden flex flex-col relative text-brand-text">
      {/* Navigation Header */}
      <header className="absolute top-0 left-0 w-full z-50 p-6 flex justify-between items-center bg-gradient-to-b from-brand-bg/80 to-transparent">
        <div className="flex items-center gap-4">
          <div className="w-8 h-8 bg-brand-accent flex items-center justify-center text-white font-serif italic text-xl">C</div>
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-text hidden md:block">Border Exploration之旅</span>
        </div>
        
        <div className="flex items-center gap-8">
          <div className="hidden md:flex gap-4 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            <span>Slide {currentSlide + 1} / {totalSlides}</span>
          </div>
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="p-2 hover:bg-brand-accent/10 transition-colors"
          >
            <Menu size={24} />
          </button>
        </div>
      </header>

      {/* Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-brand-text/95 text-white flex flex-col p-12"
          >
            <button onClick={() => setIsMenuOpen(false)} className="self-end p-4">
              <X size={32} />
            </button>
            <div className="flex-1 flex flex-col justify-center max-w-2xl mx-auto w-full">
              <p className="text-brand-accent text-xs uppercase tracking-[0.5em] font-bold mb-12 italic">Itinerary Navigation</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-20 gap-y-6">
                {[
                  "開始旅程", "任務藍圖", 
                  "Day 1 落地清萊", "Day 2 藝術奇境", 
                  "Day 3 北進美塞", "Day 4 金三角", 
                  "Day 5 翠綠時光", "Day 6 跨境入緬", 
                  "預算管理", "必備清單", "安全規範"
                ].map((item, idx) => (
                  <button 
                    key={idx}
                    onClick={() => {
                      setDirection(idx > currentSlide ? 1 : -1);
                      setCurrentSlide(idx);
                      setIsMenuOpen(false);
                    }}
                    className={`text-left text-2xl md:text-3xl font-serif hover:text-brand-accent transition-colors flex items-center gap-4 ${currentSlide === idx ? 'text-brand-accent' : ''}`}
                  >
                    <span className="text-sm opacity-30 font-sans italic">0{idx + 1}</span>
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Slide Content */}
      <main className="flex-1 relative">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 }
            }}
            className="absolute inset-0 w-full h-full flex items-center justify-center p-6 md:p-20"
          >
            <div className="w-full max-w-7xl h-full flex flex-col justify-center">
              {currentSlide === 0 && <HeroSlide />}
              {currentSlide === 1 && <BlueprintSlide />}
              {currentSlide >= 2 && currentSlide <= 7 && <DaySlide day={DAYS[currentSlide - 2]} />}
              {currentSlide === 8 && <BudgetSlide />}
              {currentSlide === 9 && <EssentialsSlide />}
              {currentSlide === 10 && <SafetySlide />}
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Progress Bar & Navigation Controls */}
      <footer className="h-20 bg-white border-t border-gray-100 flex items-center px-6 md:px-12 relative z-50">
        <div className="flex-1 hidden md:block">
          <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
            <motion.div 
              initial={false}
              animate={{ width: `${((currentSlide + 1) / totalSlides) * 100}%` }}
              className="h-full bg-brand-accent" 
            />
          </div>
        </div>
        
        <div className="flex items-center gap-6 ml-auto">
          <button 
            onClick={() => paginate(-1)}
            disabled={currentSlide === 0}
            className={`w-12 h-12 flex items-center justify-center border border-gray-100 transition-all ${currentSlide === 0 ? 'opacity-20 cursor-not-allowed' : 'hover:bg-brand-bg'}`}
          >
            <ChevronLeft size={24} />
          </button>
          <div className="text-sm font-serif italic">
            {currentSlide + 1} <span className="text-gray-300 mx-2">/</span> {totalSlides}
          </div>
          <button 
            onClick={() => paginate(1)}
            disabled={currentSlide === totalSlides - 1}
            className={`px-8 h-12 flex items-center gap-3 bg-brand-accent text-white text-xs font-bold uppercase tracking-widest transition-all ${currentSlide === totalSlides - 1 ? 'opacity-20 cursor-not-allowed' : 'hover:bg-brand-accent/90'}`}
          >
            Next Slide <ChevronRight size={16} />
          </button>
        </div>
      </footer>
    </div>
  );
}

// --- Specific Slide Components ---

function HeroSlide() {
  return (
    <div className="flex flex-col md:flex-row h-full items-center gap-12 md:gap-20">
      <div className="flex-1 w-full h-[300px] md:h-[600px] relative overflow-hidden group">
        <img 
          src="https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Mekong_River_at_Golden_Triangle.jpg/1200px-Mekong_River_at_Golden_Triangle.jpg" 
          alt="Golden Buddha at Golden Triangle" 
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
        />
        <div className="absolute inset-0 border-[20px] border-brand-bg opacity-20 pointer-events-none" />
      </div>
      <div className="flex-1 text-left">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-px w-12 bg-brand-accent" />
          <span className="text-xs uppercase tracking-[0.4em] font-bold text-brand-accent italic">Departure 2024</span>
        </div>
        <h1 className="text-7xl md:text-9xl font-serif leading-none mb-8 text-brand-text">
          清萊 <br />
          <span className="text-brand-accent flex items-center gap-4">
            <ArrowRight size={60} className="stroke-[1px]" /> 大其力
          </span>
        </h1>
        <p className="text-2xl md:text-3xl font-serif text-brand-text italic border-l-4 border-brand-accent pl-8 py-2">
          六天五夜 · 跨國邊境探索之旅
        </p>
        <p className="mt-12 text-gray-400 text-sm tracking-[0.2em] font-medium leading-relaxed max-w-sm">
          泰國清萊深度文化巡禮，跨越友誼大橋，探訪緬甸邊境人文史跡。
        </p>
      </div>
    </div>
  );
}

function BlueprintSlide() {
  return (
    <div className="h-full flex flex-col justify-center">
      <div className="mb-16">
        <h2 className="text-5xl md:text-6xl font-serif mb-4">六日任務執行藍圖</h2>
        <p className="text-brand-accent text-sm uppercase tracking-widest font-bold italic">Mission Strategic Framework</p>
        <div className="h-px w-32 bg-brand-accent mt-6" />
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        {[
          { phase: "Phase 1: 建立基地", days: "Day 1-3", dot: "bg-brand-accent", items: ["文化適應", "物資採購", "後勤部署"], desc: "以清萊為中心，建立基本資訊與後勤補給網絡。" },
          { phase: "Phase 2: 推進邊境", days: "Day 3-4", dot: "bg-blue-400", items: ["全泰北地理考察", "邊境緩衝熱身"], desc: "深入泰緬邊境小區，適應邊界特殊的地緣氣息。" },
          { phase: "Phase 3: 正式跨越", days: "Day 5-6", dot: "bg-red-400", items: ["最後物資整備", "跨越友誼大橋"], desc: "完成最後清點，步行跨越大其力大橋，進入新境界。" }
        ].map((p, i) => (
          <div key={i} className="bg-white p-12 border border-gray-100 relative group hover:border-brand-accent transition-colors duration-500">
            <div className="flex items-center justify-between mb-8">
              <span className="text-xs uppercase tracking-widest font-bold text-gray-400">{p.days}</span>
              <div className={`w-3 h-3 rounded-full ${p.dot}`} />
            </div>
            <h3 className="text-2xl font-serif italic text-brand-accent mb-6">{p.phase}</h3>
            <p className="text-sm text-gray-400 mb-8 leading-relaxed font-light italic">{p.desc}</p>
            <ul className="space-y-4 pt-8 border-t border-gray-50">
              {p.items.map((item, j) => (
                <li key={j} className="text-sm text-gray-600 flex items-center gap-3">
                  <ChevronRight size={16} className="text-brand-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function DaySlide({ day }: { day: any }) {
  return (
    <div className="flex flex-col md:flex-row h-full gap-12 md:gap-20 items-center">
      <div className="flex-1 w-full h-[300px] md:h-[600px] relative">
        <div className="absolute -inset-6 border border-brand-accent/20 -z-10" />
        <img src={day.image} alt={day.title} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 shadow-2xl" />
        <div className="absolute bottom-8 right-8 bg-brand-accent p-6 text-white text-6xl font-serif italic shadow-2xl">
          0{day.num}
        </div>
      </div>
      
      <div className="flex-1 text-left space-y-8">
        <div className="space-y-4">
          <p className="text-brand-accent font-bold uppercase tracking-[0.3em] text-xs italic">Chronicle Day 0{day.num}</p>
          <h2 className="text-4xl md:text-5xl font-serif leading-tight">{day.title}</h2>
          <p className="text-gray-400 font-light italic">{day.subtitle}</p>
        </div>
        
        <p className="text-gray-600 leading-relaxed font-light border-l-2 border-brand-accent/30 pl-6">
          {day.description}
        </p>
        
        <div className="bg-white/50 border border-gray-100 p-8 space-y-8">
          {day.todo && (
            <div className="space-y-4">
              <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent">清單執行項目</p>
              <div className="grid gap-3">
                {day.todo.map((t: string, idx: number) => (
                  <div key={idx} className="flex gap-4 text-sm text-gray-600 items-start">
                    <CheckCircle2 size={18} className="text-brand-accent shrink-0 mt-0.5" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {day.morning && (
            <div className="grid grid-cols-2 gap-8">
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">上午精華</p>
                <p className="text-sm text-gray-600 leading-relaxed">{day.morning}</p>
              </div>
              <div className="space-y-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400">下午推進</p>
                <p className="text-sm text-gray-600 leading-relaxed italic">{day.afternoon}</p>
              </div>
            </div>
          )}

          {day.steps && (
            <div className="space-y-4">
              <p className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">跨國流程拆解</p>
              <div className="space-y-4">
                {day.steps.map((s: string, idx: number) => (
                  <div key={idx} className="flex gap-4 items-center">
                    <div className="w-8 h-8 rounded-full border border-brand-accent flex items-center justify-center text-[10px] font-bold text-brand-accent">
                      {idx + 1}
                    </div>
                    <span className="text-sm text-gray-600 font-medium">{s}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {(day.note || day.reminder) && (
          <div className="flex gap-4 items-start bg-brand-bg p-6 italic shadow-sm">
            <div className="w-10 h-10 shrink-0 bg-brand-text text-white flex items-center justify-center rounded-full text-xl font-serif">i</div>
            <p className="text-xs text-gray-500 leading-relaxed">
              {day.note || day.reminder}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

function BudgetSlide() {
  return (
    <div className="h-full flex flex-col justify-center">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-serif mb-4 text-brand-text">聰明預算規劃</h2>
        <p className="text-brand-accent text-sm uppercase tracking-widest font-bold italic">Budget Management Strategy</p>
        <div className="h-px w-24 bg-brand-accent mt-6" />
      </div>
      
      <div className="grid md:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <p className="text-5xl md:text-6xl font-serif text-brand-accent leading-tight">
            30,000 TWD <br />
            <span className="text-brand-text">完成跨境之旅</span>
          </p>
          <div className="space-y-6 text-gray-500 font-light italic leading-relaxed h-full border-l-2 border-brand-accent/20 pl-8">
            <p>● 預算基準 30,000 台幣，包含所有交通、食宿及基本購物。</p>
            <p>● 貨幣匯率參考：1 TWD ≈ 1.1 THB / 130 MMK。</p>
            <p>● 建議攜帶部分美金現鈔，以應對部分邊境手續所需。</p>
          </div>
        </div>
        
        <div className="bg-white border p-1 border-gray-100 shadow-2xl">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-brand-bg text-[10px] uppercase tracking-[0.2em] font-bold">
                <th className="p-6">項目內容</th>
                <th className="p-6 text-right">預計金額 (TWD)</th>
                <th className="p-6 text-right">比重</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              {BUDGET.map((b, i) => (
                <tr key={i} className="border-b last:border-0 border-gray-50 hover:bg-brand-bg transition-colors">
                  <td className="p-6 font-medium">{b.item}</td>
                  <td className="p-6 text-right font-serif text-lg">{b.cost}</td>
                  <td className="p-6 text-right text-gray-300 font-bold">{b.percentage}</td>
                </tr>
              ))}
              <tr className="bg-brand-text text-white">
                <td className="p-6 font-bold text-brand-accent italic uppercase tracking-widest">Total Limit</td>
                <td className="p-6 text-right font-serif text-2xl font-bold">~ 30,000</td>
                <td className="p-6 text-right text-white/30">100%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function EssentialsSlide() {
  return (
    <div className="h-full flex flex-col justify-center">
      <div className="mb-12">
        <h2 className="text-4xl md:text-5xl font-serif mb-4 text-brand-text">出發前必備—關鍵物資清單</h2>
        <p className="text-brand-accent text-sm uppercase tracking-widest font-bold italic">Pre-departure Inventory</p>
        <div className="h-px w-24 bg-brand-accent mt-6" />
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
        {[
          { icon: ShieldAlert, label: "文件準備 (最重要的)", items: ["護照正本 (有效半年以上)", "越南 / 緬甸 eVisa + 影印本 2 份", "簽證或免簽核對文件", "工作合約影本"] },
          { icon: Plane, label: "通訊安全", items: ["泰國當地網卡 (30天以上)", "大其力當地網卡 (10萬MMK)", "2 套以上 VPN 軟體", "漫遊備案"] },
          { icon: CheckCircle2, label: "健康與安全", items: ["常用藥物 (散熱、腸胃)", "驅蚊液、晒後修復霜", "個人保險證明", "防疫護具"], color: "text-green-600" },
          { icon: Wallet, label: "財務準備", items: ["足額台幣現金", "支付工具 (泰、緬支付)", "雲端資料多帳號同步", "信用卡備用卡"] }
        ].map((group, i) => (
          <div key={i} className="bg-white p-10 border border-gray-100 flex flex-col h-full hover:border-brand-accent transition-all">
            <div className={`w-14 h-14 shrink-0 bg-brand-bg flex items-center justify-center mb-8 ${group.color || 'text-brand-accent'}`}>
              <group.icon size={28} />
            </div>
            <h4 className="text-xl font-serif mb-6 italic">{group.label}</h4>
            <ul className="space-y-4 flex-1">
              {group.items.map((item, j) => (
                <li key={j} className="text-xs text-gray-500 flex items-start gap-3 leading-relaxed">
                  <div className="w-1 h-1 rounded-full bg-brand-accent mt-1.5 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

function SafetySlide() {
  return (
    <div className="h-full bg-brand-text text-white p-12 md:p-24 relative overflow-hidden flex flex-col justify-center border-[20px] border-brand-accent/10">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-brand-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[100px]" />
      <div className="relative z-10 grid md:grid-cols-2 gap-20 items-center">
        <div className="space-y-12">
          <div className="space-y-4">
            <p className="text-brand-accent font-bold uppercase tracking-[0.5em] text-xs italic">Operational Security</p>
            <h2 className="text-5xl md:text-6xl font-serif leading-tight">
              跨國風險控管 SOP <br />
              <span className="text-white/40 text-3xl italic">Safety Protocol First</span>
            </h2>
          </div>
          
          <div className="space-y-10">
            {[
              { title: "通訊安全網", desc: "進入大其力。第一時間確認網路訊號，更換 SIM 卡。測試跨越友誼大橋後至大其力住宿的安全連線。" },
              { title: "預警安全", desc: "將跨國前與後的人員成員以 2 人為一小組，隨時相互聯繫，目的地後互相確認安全並回傳位置通知。" },
              { title: "緊急應對 (非常重要)", desc: "保持冷靜，避免在公共場合進行敏感議題。隨時了解最近的領事館位置或緊急救援單位之聯絡方式。" }
            ].map((p, i) => (
              <div key={i} className="flex gap-6 group">
                <div className="w-1 h-12 bg-brand-accent transition-all group-hover:h-20" />
                <div className="space-y-2">
                  <h4 className="font-bold text-brand-accent flex items-center gap-3">
                    <span className="text-[10px] font-mono text-white/30">0{i+1}</span>
                    {p.title}
                  </h4>
                  <p className="text-sm text-gray-400 font-light leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-12 bg-white/5 border border-white/10 p-12 backdrop-blur-xl">
          <div className="space-y-8">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-brand-accent">Emergency Contact Archive</p>
            <div className="space-y-6">
              <div className="flex justify-between items-baseline border-b border-white/10 pb-4">
                <span className="text-sm text-gray-500 font-light italic">緊急連絡手聯</span>
                <span className="text-3xl font-serif">+886 - XXX - XXX - XXX</span>
              </div>
              <div className="flex justify-between items-baseline border-b border-white/10 pb-4 opacity-50">
                <span className="text-sm text-gray-500 font-light italic">清萊地接中心</span>
                <span className="text-xl font-serif">+66 - 08 - XXX - XXXX</span>
              </div>
            </div>
          </div>
          
          <div className="bg-brand-accent/10 p-8 border border-brand-accent/30 space-y-4">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-accent italic">Departure Advisory</p>
            <p className="text-xs text-gray-400 leading-relaxed font-light">
              出發前請確認掌握最新的疫情入境或邊境開放狀態。目前進入大其力需提前申請簽證。請確保全程保持通訊暢通。
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
