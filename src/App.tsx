import React, { useState, useEffect, useRef } from 'react';
import { 
  STATES_AND_UTS_DATA, 
  INDIA_OVERVIEW, 
  INDIA_QUIZ,
  INDIA_DEFENCE_DATA
 } from './data/indiaData';
import { STATE_RTO_PREFIXES, POPULAR_RTO_DATA } from './data/rtoData';
import { StateData, QuizQuestion } from './types';
import { 
  Search, 
  MapPin, 
  Compass, 
  Sparkles, 
  Send, 
  Heart, 
  ListFilter, 
  Utensils, 
  Calendar, 
  Bot, 
  Info, 
  X, 
  ChevronRight, 
  Loader2, 
  HelpCircle, 
  Gift, 
  Trophy, 
  Dribbble, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle,
  Shield,
  Target
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
}

const STATE_CAPITAL_COOPS: Record<string, { lat: number; lon: number }> = {
  "andhra-pradesh": { lat: 16.506, lon: 80.648 },
  "arunachal-pradesh": { lat: 27.102, lon: 93.616 },
  "assam": { lat: 26.143, lon: 91.790 },
  "bihar": { lat: 25.594, lon: 85.137 },
  "chhattisgarh": { lat: 21.251, lon: 81.629 },
  "goa": { lat: 15.490, lon: 73.827 },
  "gujarat": { lat: 23.215, lon: 72.636 },
  "haryana": { lat: 30.733, lon: 76.779 },
  "himachal-pradesh": { lat: 31.104, lon: 77.173 },
  "jharkhand": { lat: 23.344, lon: 85.309 },
  "karnataka": { lat: 12.971, lon: 77.594 },
  "kerala": { lat: 8.524, lon: 76.936 },
  "madhya-pradesh": { lat: 23.259, lon: 77.412 },
  "maharashtra": { lat: 19.076, lon: 72.877 },
  "manipur": { lat: 24.817, lon: 93.936 },
  "meghalaya": { lat: 25.576, lon: 91.883 },
  "mizoram": { lat: 23.730, lon: 92.717 },
  "nagaland": { lat: 25.675, lon: 94.108 },
  "odisha": { lat: 20.296, lon: 85.824 },
  "punjab": { lat: 30.733, lon: 76.779 },
  "rajasthan": { lat: 26.912, lon: 75.787 },
  "sikkim": { lat: 27.331, lon: 88.613 },
  "tamil-nadu": { lat: 13.082, lon: 80.270 },
  "telangana": { lat: 17.385, lon: 78.486 },
  "tripura": { lat: 23.831, lon: 91.278 },
  "uttar-pradesh": { lat: 26.846, lon: 80.946 },
  "uttarakhand": { lat: 30.316, lon: 78.032 },
  "west-bengal": { lat: 22.572, lon: 88.363 },
  "andaman-nicobar": { lat: 11.623, lon: 92.726 },
  "chandigarh": { lat: 30.733, lon: 76.779 },
  "dadra-nagar-haveli-daman-diu": { lat: 20.397, lon: 72.832 },
  "delhi": { lat: 28.613, lon: 77.209 },
  "jammu-kashmir": { lat: 34.083, lon: 74.797 },
  "ladakh": { lat: 34.152, lon: 77.577 },
  "lakshadweep": { lat: 10.566, lon: 72.641 },
  "puducherry": { lat: 11.941, lon: 79.808 },
};

const getWeatherDescription = (code: number) => {
  if (code === 0) return { desc: "Clear sky ☀️", color: "text-amber-500" };
  if (code >= 1 && code <= 3) return { desc: "Mainly clear / Partly cloudy 🌤️", color: "text-blue-400" };
  if (code === 45 || code === 48) return { desc: "Foggy conditions 🌫️", color: "text-slate-400" };
  if (code >= 51 && code <= 55) return { desc: "Light drizzle 🌧️", color: "text-slate-500" };
  if (code >= 61 && code <= 65) return { desc: "Rain showers 🌧️", color: "text-blue-500" };
  if (code >= 71 && code <= 77) return { desc: "Snowfall ❄️", color: "text-sky-300" };
  if (code >= 80 && code <= 82) return { desc: "Violent rain showers ⛈️", color: "text-indigo-500" };
  if (code >= 95 && code <= 99) return { desc: "Thunderstorm warning 🌩️", color: "text-purple-600" };
  return { desc: "Overcast skies ☁️", color: "text-slate-600" };
};

export default function App() {
  // --- States for exploration ---
  const [selectedState, setSelectedState] = useState<StateData>(() => {
    // Initial default: Rajasthan or first state
    return STATES_AND_UTS_DATA.find(s => s.id === 'rajasthan') || STATES_AND_UTS_DATA[0];
  });
  const [searchStateQuery, setSearchStateQuery] = useState('');
  const [selectedZone, setSelectedZone] = useState<string>('All');
  const [selectedType, setSelectedType] = useState<string>('All');

  // --- States for real-time widgets ---
  const [istTime, setIstTime] = useState('');
  const [weatherData, setWeatherData] = useState<{
    temp: number;
    wind: number;
    code: number;
    loading: boolean;
    error: string | null;
  } | null>(null);

  // Dynamic ticking IST clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const utc = now.getTime() + now.getTimezoneOffset() * 60000;
      const istOffset = 5.5 * 3600000;
      const istDate = new Date(utc + istOffset);
      
      const timeString = istDate.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      const dateString = istDate.toLocaleDateString('en-IN', {
        day: '2-digit',
        month: 'short',
        weekday: 'short'
      });
      setIstTime(`${dateString} | ${timeString}`);
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Fetch real-time weather from Open-Meteo for selected state capital
  useEffect(() => {
    if (!selectedState) return;
    const coords = STATE_CAPITAL_COOPS[selectedState.id];
    if (!coords) {
      setWeatherData(null);
      return;
    }

    setWeatherData({ temp: 0, wind: 0, code: 0, loading: true, error: null });

    const fetchWeather = async () => {
      try {
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${coords.lat}&longitude=${coords.lon}&current_weather=true`);
        if (!res.ok) throw new Error("Failed to load weather");
        const json = await res.json();
        if (json.current_weather) {
          setWeatherData({
            temp: json.current_weather.temperature,
            wind: json.current_weather.windspeed,
            code: json.current_weather.weathercode,
            loading: false,
            error: null
          });
        } else {
          throw new Error("No weather data found");
        }
      } catch (err) {
        setWeatherData({
          temp: 0,
          wind: 0,
          code: 0,
          loading: false,
          error: "Weather service unavailable"
        });
      }
    };

    fetchWeather();
  }, [selectedState]);

  // --- States for City/District instant research ---
  const [citySearchQuery, setCitySearchQuery] = useState('');
  const [citySearchResult, setCitySearchResult] = useState<string | null>(null);
  const [loadingCitySearch, setLoadingCitySearch] = useState(false);
  const [citySearchError, setCitySearchError] = useState<string | null>(null);

  // --- States for the Gemini chatbot ---
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "model",
      text: "Namaste! I am your Tiranga India Guide. 🌟\n\nI can tell you anything about India's legendary history, 28 diverse states, 8 union territories, hidden district secrets, savory recipes, and classical festivals. What would you like to explore today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [chatInput, setChatInput] = useState('');
  const [sendingMessage, setSendingMessage] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // --- States for Trivia Quiz Game ---
  const [quizQuestions, setQuizQuestions] = useState<QuizQuestion[]>(() => {
    // Generate a deterministic daily rotation set out of the 20 questions
    const today = new Date();
    const dateString = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
    let hash = 0;
    for (let i = 0; i < dateString.length; i++) {
      hash = dateString.charCodeAt(i) + ((hash << 5) - hash);
    }
    const startIndex = Math.abs(hash) % INDIA_QUIZ.length;
    const selected: QuizQuestion[] = [];
    for (let i = 0; i < 5; i++) {
      const idx = (startIndex + i) % INDIA_QUIZ.length;
      selected.push({ ...INDIA_QUIZ[idx] });
    }
    return selected;
  });
  const [quizDayLabel, setQuizDayLabel] = useState<string>(() => {
    return new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
  });
  const [quizSourceType, setQuizSourceType] = useState<'daily' | 'gemini'>('daily');
  const [loadingQuizGeneration, setLoadingQuizGeneration] = useState(false);
  const [quizGenerationError, setQuizGenerationError] = useState<string | null>(null);

  const [quizIndex, setQuizIndex] = useState(0);
  const [quizSelectedResult, setQuizSelectedResult] = useState<string | null>(null);
  const [quizShowFact, setQuizShowFact] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  // --- States for District RTO Search Directory ---
  const [rtoSearchQuery, setRtoSearchQuery] = useState('');
  const [rtoSelectedState, setRtoSelectedState] = useState<string>('All');
  const [selectedRtoItem, setSelectedRtoItem] = useState<any | null>(null);
  const [rtoAIReport, setRtoAIReport] = useState<string | null>(null);
  const [loadingRtoReport, setLoadingRtoReport] = useState(false);
  const [rtoReportError, setRtoReportError] = useState<string | null>(null);

  // --- States for Indian Defence System ---
  const [selectedDefenceBranch, setSelectedDefenceBranch] = useState<string>('army');
  const [expandedDefenceAsset, setExpandedDefenceAsset] = useState<string>('');

  // Auto scroll chat to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages, sendingMessage]);

  // Handle Gemini chat submit
  const handleSendChatMessage = async (presetText?: string) => {
    const textToSend = presetText || chatInput;
    if (!textToSend.trim() || sendingMessage) return;

    const userMsgId = `user-${Date.now()}`;
    const userMessage: ChatMessage = {
      id: userMsgId,
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages(prev => [...prev, userMessage]);
    if (!presetText) setChatInput('');
    setSendingMessage(true);

    try {
      // Build conversation history excluding current input
      const preparedHistory = chatMessages.map(m => ({
        role: m.role,
        text: m.text
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          history: preparedHistory,
          message: textToSend
        })
      });

      if (!response.ok) {
        throw new Error('Failed to fetch guide answer');
      }

      const data = await response.json();
      const modelMessage: ChatMessage = {
        id: `model-${Date.now()}`,
        role: 'model',
        text: data.text || "I was unable to retrieve a response. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error(error);
      const errorMessage: ChatMessage = {
        id: `error-${Date.now()}`,
        role: 'model',
        text: "Namaste, I had a small hitch connecting to my knowledge base. Please check that your Gemini API Key is active in Settings > Secrets. In the meantime, feel free to browse our vast preloaded database of states, dishes, and sights!",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setChatMessages(prev => [...prev, errorMessage]);
    } finally {
      setSendingMessage(false);
    }
  };

  // Handle City & District Search lookup
  const handleCitySearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!citySearchQuery.trim() || loadingCitySearch) return;

    setLoadingCitySearch(true);
    setCitySearchError(null);
    setCitySearchResult(null);

    try {
      const promptText = `Provide a highly interesting, factual, and concise 2-paragraph bento guide summary about "${citySearchQuery}" (which could be an Indian city, district, town, or tourist landmark). Include: 
1. Which state/UT it belongs to, and its unique cultural, historical, or geographic significance.
2. 3 short notable highlights (using modern bullet points) like famous local monuments, temples, typical local dishes, or industries.
Be engaging and format nicely using bullet points and brief text.`;

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          message: promptText
        })
      });

      if (!response.ok) {
        throw new Error('Failed to load city details');
      }

      const data = await response.json();
      setCitySearchResult(data.text);
    } catch (err) {
      console.error(err);
      setCitySearchError("Unable to fetch real-time intelligence for this city. Please make sure your Gemini API Key is configured in the Secrets panel, or try searching for another legendary spot like 'Udaipur', 'Varanasi', 'Hampi', or 'Shimla'!");
    } finally {
      setLoadingCitySearch(false);
    }
  };

  // Quick preset city lookup
  const handleQuickCityClick = (cityName: string) => {
    setCitySearchQuery(cityName);
    // Trigger search programmatically
    const mockEvent = { preventDefault: () => {} } as React.FormEvent;
    setTimeout(() => {
      setLoadingCitySearch(true);
      setCitySearchError(null);
      setCitySearchResult(null);
      fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: `Provide a highly interesting, factual, and concise 2-paragraph bento guide summary about "${cityName}" (which could be an Indian city, district, town, or tourist landmark). Include:
1. Which state/UT it belongs to, and its unique cultural, historical, or geographic significance.
2. 3 short notable highlights (using modern bullet points) like famous local monuments, temples, typical local dishes, or industries.
Be engaging and format nicely using bullet points and brief text.`
        })
      })
      .then(r => r.json())
      .then(data => setCitySearchResult(data.text))
      .catch(() => setCitySearchError("Service connection paused. Set your secret keys to access live guides!"))
      .finally(() => setLoadingCitySearch(false));
    }, 50);
  };

  // Handle RTO detailed research with Gemini 3.5 live
  const handleResearchRTO = async (item: any) => {
    setSelectedRtoItem(item);
    setRtoAIReport(null);
    setLoadingRtoReport(true);
    setRtoReportError(null);

    const fallbackReport = `### **${item.code} — ${item.district} Regional Transport Office Report**

*🛡️ Offline Vahan Ledger Active (AI Service Is Experiencing High Demand)*

This transport code **${item.code}** operates under the official command of the **${item.state}** Motor Vehicles Department.

1. **Office Scope & Jurisdiction**: This office registers and approves transport certificates, high-security registration plates (HSRP), and handles regular fitness evaluations within the historic and municipal boundaries of the **${item.district}** district.
2. **Citizen Services Format**: In strict compliance with the **Ministry of Road Transport and Highways (MoRTH)**, citizens can log into the centralized National **Vahan** and **Sarathi** portals to complete learner driving permit slots, vehicle ownership transfers, and pay green tax variables.
3. **Important Advisory**: When visiting the ${item.district} regional office, be sure to bring original permanent residence proofs, standard vehicle physical invoices, dynamic emission fitness certificates (PUC), and proof of valid third-party insurance coverage as mandated under the Motor Vehicles Act.`;

    try {
      const res = await fetch('/api/research-rto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          code: item.code,
          district: item.district,
          state: item.state
        })
      });
      const data = await res.json();
      if (data.error && !data.report) {
        setRtoAIReport(fallbackReport);
      } else {
        setRtoAIReport(data.report || fallbackReport);
      }
    } catch (e: any) {
      setRtoAIReport(fallbackReport);
    } finally {
      setLoadingRtoReport(false);
    }
  };

  // Filter RTO Directory List based on search inputs
  const filteredRtoData = POPULAR_RTO_DATA.filter((item) => {
    const matchesState = rtoSelectedState === 'All' || item.state === rtoSelectedState;
    
    // Clean RTO search code query (e.g. remove hyphens/spaces for better matching like "MH12" looking up "MH-12")
    const cleanQuery = rtoSearchQuery.replace(/[\s-]/g, '').toLowerCase();
    const cleanCode = item.code.replace(/[\s-]/g, '').toLowerCase();
    
    const matchesSearch = !rtoSearchQuery.trim() ||
      item.code.toLowerCase().includes(rtoSearchQuery.toLowerCase()) ||
      cleanCode.includes(cleanQuery) ||
      item.district.toLowerCase().includes(rtoSearchQuery.toLowerCase()) ||
      item.officeZone.toLowerCase().includes(rtoSearchQuery.toLowerCase());
      
    return matchesState && matchesSearch;
  });

  // Trivia interaction
  const handleQuizAnswer = (option: string) => {
    if (quizSelectedResult !== null) return;
    setQuizSelectedResult(option);
    setQuizShowFact(true);
    if (option === quizQuestions[quizIndex].answer) {
      setQuizScore(prev => prev + 1);
    }
  };

  const nextQuizQuestion = () => {
    setQuizSelectedResult(null);
    setQuizShowFact(false);
    if (quizIndex < quizQuestions.length - 1) {
      setQuizIndex(prev => prev + 1);
    } else {
      setQuizFinished(true);
    }
  };

  const resetQuiz = () => {
    setQuizIndex(0);
    setQuizSelectedResult(null);
    setQuizShowFact(false);
    setQuizScore(0);
    setQuizFinished(false);
  };

  const handleFetchGeminiQuiz = async () => {
    setLoadingQuizGeneration(true);
    setQuizGenerationError(null);
    try {
      const response = await fetch('/api/generate-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' }
      });
      const data = await response.json();
      if (data.useFallback || !data.questions || data.questions.length === 0) {
        // Fallback: pick a different random subset of 5 questions from INDIA_QUIZ
        const shuffled = [...INDIA_QUIZ].sort(() => 0.5 - Math.random());
        const selected = shuffled.slice(0, 5);
        setQuizQuestions(selected);
        setQuizSourceType('gemini');
        setQuizDayLabel("Refreshed Seeded Pool");
        setQuizIndex(0);
        setQuizSelectedResult(null);
        setQuizShowFact(false);
        setQuizScore(0);
        setQuizFinished(false);
        if (data.error) {
          setQuizGenerationError(data.error);
        }
      } else {
        setQuizQuestions(data.questions);
        setQuizSourceType('gemini');
        setQuizDayLabel("AI Live Generated Force");
        setQuizIndex(0);
        setQuizSelectedResult(null);
        setQuizShowFact(false);
        setQuizScore(0);
        setQuizFinished(false);
      }
    } catch (e) {
      const shuffled = [...INDIA_QUIZ].sort(() => 0.5 - Math.random());
      const selected = shuffled.slice(0, 5);
      setQuizQuestions(selected);
      setQuizSourceType('gemini');
      setQuizDayLabel("Refreshed Seeded Pool");
      setQuizIndex(0);
      setQuizSelectedResult(null);
      setQuizShowFact(false);
      setQuizScore(0);
      setQuizFinished(false);
      setQuizGenerationError("Offline mode. Loaded other randomized offline questions!");
    } finally {
      setLoadingQuizGeneration(false);
    }
  };

  const handleLoadDailyQuizDirectly = () => {
    const today = new Date();
    const dateString = `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
    let hash = 0;
    for (let i = 0; i < dateString.length; i++) {
      hash = dateString.charCodeAt(i) + ((hash << 5) - hash);
    }
    const startIndex = Math.abs(hash) % INDIA_QUIZ.length;
    const selected: QuizQuestion[] = [];
    for (let i = 0; i < 5; i++) {
      const idx = (startIndex + i) % INDIA_QUIZ.length;
      selected.push({ ...INDIA_QUIZ[idx] });
    }
    setQuizQuestions(selected);
    setQuizSourceType('daily');
    setQuizDayLabel(today.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' }));
    setQuizIndex(0);
    setQuizSelectedResult(null);
    setQuizShowFact(false);
    setQuizScore(0);
    setQuizFinished(false);
    setQuizGenerationError(null);
  };

  // Filters
  const filteredStates = STATES_AND_UTS_DATA.filter(state => {
    const matchesSearch = state.name.toLowerCase().includes(searchStateQuery.toLowerCase()) || 
                          state.capital.toLowerCase().includes(searchStateQuery.toLowerCase()) ||
                          state.languages.some(l => l.toLowerCase().includes(searchStateQuery.toLowerCase()));
    const matchesZone = selectedZone === 'All' || state.zone === selectedZone;
    const matchesType = selectedType === 'All' || state.type === selectedType;
    return matchesSearch && matchesZone && matchesType;
  });

  const zones = ['All', 'Northern', 'Southern', 'Eastern', 'Western', 'Central', 'North-Eastern'];

  return (
    <div className="min-h-screen bg-[#F8FAFC] flex flex-col font-sans text-slate-800">
      {/* 1. Header Section with Tiranga Accent Line */}
      <header className="h-16 flex items-center justify-between px-4 md:px-8 bg-white border-b border-slate-200 shrink-0 shadow-xs relative z-15">
        {/* Flag colored glowing bar on top edges */}
        <div className="absolute top-0 left-0 right-0 h-1.5 flex">
          <div className="flex-1 bg-[#FF9933]" />
          <div className="flex-1 bg-white" />
          <div className="flex-1 bg-[#138808]" />
        </div>

        <div className="flex items-center gap-3">
          {/* Tri-color tiny square bento bars */}
          <div className="flex flex-col gap-0.5" id="tiranga-color-bar">
            <div className="w-6 h-1 rounded-xs bg-[#FF9933]" />
            <div className="w-5 h-1 rounded-xs bg-slate-300" />
            <div className="w-6 h-1 rounded-xs bg-[#138808]" />
          </div>
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#FF9933] block leading-none">Tiranga Edition</span>
            <h1 className="text-xl md:text-2xl font-black tracking-tight text-[#000080]">
              BHARAT<span className="font-light text-slate-400">EXPLORER</span>
            </h1>
          </div>
        </div>

        {/* Ashoka Chakra Center Emblem Rotating slowly as interactive craft */}
        <div className="hidden sm:flex items-center gap-2 px-3 py-1 bg-[#000080]/5 rounded-full border border-[#000080]/10 text-xs font-semibold text-[#000080]">
          <svg className="w-4 h-4 text-[#000080] animate-[spin_20s_linear_infinite]" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="3" />
            <circle cx="50" cy="50" r="8" fill="currentColor" />
            {Array.from({ length: 24 }).map((_, i) => (
              <line
                key={i}
                x1="50"
                y1="50"
                x2={50 + 46 * Math.sin((i * 15 * Math.PI) / 180)}
                y2={50 - 46 * Math.cos((i * 15 * Math.PI) / 180)}
                stroke="currentColor"
                strokeWidth="2"
              />
            ))}
          </svg>
          <span className="font-mono text-[11px] tracking-wider uppercase">Satyamev Jayate</span>
        </div>

        <div className="flex items-center gap-2">
          {istTime && (
            <div className="hidden lg:flex flex-col items-end text-right px-3 py-0.5 border-r border-slate-200 pr-3">
              <span className="text-[8px] tracking-widest font-black text-[#FF9933] font-mono">LIVE IST TIME</span>
              <span className="text-xs font-black text-[#000080] font-mono leading-none mt-0.5">{istTime.split(' | ')[1]}</span>
              <span className="text-[9px] text-[#138808] font-black leading-none mt-1 font-mono">{istTime.split(' | ')[0]}</span>
            </div>
          )}
          <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md hidden md:inline">28 States & 8 UTs</span>
          <div className="px-3 py-1 bg-[#000080] text-white rounded-full text-xs font-bold uppercase tracking-wider">
            Amrit Kaal
          </div>
        </div>
      </header>

      {/* 2. Main Bento Content Area */}
      <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-[1700px] w-full mx-auto grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* LEFT COLUMN/BENTO REGION: Exploration & Search (8/12 grid-span) */}
        <div className="col-span-1 lg:col-span-8 flex flex-col gap-5">
          
          {/* Row A: Big National Overview banner */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-xs relative overflow-hidden flex flex-col justify-between">
            {/* Elegant fading background elements */}
            <div className="absolute right-0 top-0 w-48 h-48 bg-[#FF9933]/5 rounded-full filter blur-3xl pointer-events-none" />
            <div className="absolute left-1/3 bottom-0 w-60 h-60 bg-[#138808]/5 rounded-full filter blur-3xl pointer-events-none" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-[#FF9933] border border-amber-100 rounded-full text-xs font-bold uppercase tracking-wider">
                <Compass size={12} className="animate-spin-slow" />
                <span>Mother of Democracy</span>
              </div>
              
              <h2 className="text-3xl md:text-5xl font-black mt-3 leading-tight tracking-tight text-slate-800">
                Discover the Soul of <span className="text-[#FF9933]">Eternal</span> <span className="text-slate-600">India</span>
              </h2>
              
              <p className="mt-4 text-slate-500 text-sm md:text-base leading-relaxed max-w-2xl">
                India is a beautiful cosmos of glorious spiritual histories, magnificent stone empires, high-tech cities, and delicious cuisines. Click on the cards below to spotlight any State/UT, test your knowledge in the Trivia game, or input custom districts for a detailed guide.
              </p>
            </div>

            {/* Quick National Identity Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-8 relative z-10">
              <div className="bg-slate-50/50 p-3 rounded-2xl border border-slate-100 hover:border-amber-200 transition-all">
                <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">National Capital</span>
                <span className="text-sm font-extrabold text-[#000080]">{INDIA_OVERVIEW.capital}</span>
              </div>
              <div className="bg-slate-50/50 p-3 rounded-2xl border border-slate-100 hover:border-emerald-200 transition-all">
                <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Population</span>
                <span className="text-sm font-extrabold text-[#138808]">{INDIA_OVERVIEW.populationEstimate}</span>
              </div>
              <div className="bg-slate-50/50 p-3 rounded-2xl border border-slate-100 hover:border-orange-200 transition-all">
                <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">Total Area</span>
                <span className="text-sm font-bold text-slate-700 text-xs md:text-xs font-mono">{INDIA_OVERVIEW.areaTotal}</span>
              </div>
              <div className="bg-slate-50/50 p-3 rounded-2xl border border-slate-100 hover:border-[#000080]/30 transition-all">
                <span className="text-[10px] text-slate-400 font-bold uppercase block tracking-wider">National Anthem</span>
                <span className="text-sm font-bold text-slate-700 italic text-xs">{INDIA_OVERVIEW.nationalAnthem}</span>
              </div>
            </div>

            {/* Slow Rotating Ashoka Chakra Watermark on the edge */}
            <div className="absolute right-[-60px] bottom-[-60px] text-slate-100 opacity-20 pointer-events-none transition-transform hover:rotate-45 duration-1000">
              <svg width="240" height="240" viewBox="0 0 100 100" className="text-[#000080]/4">
                <circle cx="50" cy="50" r="46" fill="none" stroke="currentColor" strokeWidth="2" />
                <circle cx="50" cy="50" r="8" fill="currentColor" />
                {Array.from({ length: 24 }).map((_, i) => (
                  <line
                    key={i}
                    x1="50"
                    y1="50"
                    x2={50 + 46 * Math.sin((i * 15 * Math.PI) / 180)}
                    y2={50 - 46 * Math.cos((i * 15 * Math.PI) / 180)}
                    stroke="currentColor"
                    strokeWidth="1.5"
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* Row B: Two columns - State Directory Selection & State Spotlight details */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5" id="explore-states-bento">
            
            {/* List / Selection Panel directory */}
            <div className="md:col-span-5 bg-white rounded-3xl border border-slate-200 p-5 shadow-xs flex flex-col h-[520px]">
              <div className="mb-4 shrink-0">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest">State Directory</h3>
                  <span className="text-[10px] bg-[#138808]/10 text-[#138808] font-bold px-2 py-0.5 rounded-full">
                    {filteredStates.length} Active
                  </span>
                </div>

                {/* Filter Controls Accordion style */}
                <div className="flex flex-col gap-2 bg-slate-50 p-2.5 rounded-2xl border border-slate-100 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-slate-500 mb-1">
                    <ListFilter size={12} /> Filter by Zone
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {zones.map((zone) => (
                      <button
                        key={zone}
                        onClick={() => setSelectedZone(zone)}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-all ${
                          selectedZone === zone 
                            ? 'bg-[#000080] text-white shadow-xs' 
                            : 'bg-white hover:bg-slate-100 text-slate-600 border border-slate-200'
                        }`}
                      >
                        {zone.replace('-Eastern', ' NE')}
                      </button>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 mt-1 border-t border-slate-200/60 pt-1.5 justify-between">
                    <span className="font-semibold text-slate-500 text-[10px]">Territory Category:</span>
                    <div className="flex gap-1">
                      {['All', 'State', 'Union Territory'].map((type) => (
                        <button
                          key={type}
                          onClick={() => setSelectedType(type)}
                          className={`px-1.5 py-0.5 rounded-xs text-[9px] font-semibold transition-all ${
                            selectedType === type 
                              ? 'bg-slate-800 text-white' 
                              : 'bg-white hover:bg-slate-100 text-slate-500 border border-slate-200'
                          }`}
                        >
                          {type === 'Union Territory' ? 'UT' : type}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Live Search bar */}
                <div className="relative mt-3">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-slate-400">
                    <Search size={14} />
                  </span>
                  <input
                    type="text"
                    value={searchStateQuery}
                    onChange={(e) => setSearchStateQuery(e.target.value)}
                    placeholder="Search name, capital, or language..."
                    className="w-full bg-slate-50/50 hover:bg-slate-50 border border-slate-200 focus:border-[#FF9933] rounded-xl pl-9 pr-4 py-2 text-xs focus:outline-hidden transition-all text-slate-800 font-medium"
                  />
                  {searchStateQuery && (
                    <button 
                      onClick={() => setSearchStateQuery('')} 
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
                    >
                      <X size={12} />
                    </button>
                  )}
                </div>
              </div>

              {/* Scrollable list of filtered states */}
              <div className="flex-1 overflow-y-auto pr-1 space-y-1.5 scrollbar-thin">
                {filteredStates.length > 0 ? (
                  filteredStates.map((state) => {
                    const isSelected = selectedState.id === state.id;
                    return (
                      <button
                        key={state.id}
                        id={`state-card-${state.id}`}
                        onClick={() => setSelectedState(state)}
                        className={`w-full text-left p-2.5 rounded-xl border transition-all flex items-center justify-between group ${
                          isSelected 
                            ? 'bg-[#000080]/5 border-[#000080]/20 shadow-xs' 
                            : 'bg-white border-slate-100 hover:bg-slate-50 hover:border-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {/* Saffron and Green bullet for Category indicator */}
                          <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                            state.type === 'State' ? 'bg-[#FF9933]' : 'bg-[#138808]'
                          }`} title={state.type} />
                          <div className="min-w-0">
                            <h4 className={`text-xs font-extrabold truncate ${isSelected ? 'text-[#000080]' : 'text-slate-800'}`}>
                              {state.name}
                            </h4>
                            <p className="text-[10px] text-slate-400 font-mono truncate">Capital: {state.capital}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 shrink-0 text-[10px]">
                          <span className={`px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider text-[8px] ${
                            state.type === 'State' 
                              ? 'bg-amber-50 text-[#FF9933]' 
                              : 'bg-emerald-50 text-[#138808]'
                          }`}>
                            {state.zone}
                          </span>
                          <ChevronRight size={12} className={`text-slate-400 group-hover:text-slate-700 transition-transform ${isSelected ? 'translate-x-0.5 text-slate-700' : ''}`} />
                        </div>
                      </button>
                    );
                  })
                ) : (
                  <div className="text-center py-10">
                    <p className="text-xs text-slate-400 font-medium">No states found matching filters.</p>
                    <button 
                      onClick={() => { setSelectedZone('All'); setSelectedType('All'); setSearchStateQuery(''); }}
                      className="mt-2 text-[10px] font-bold text-[#FF9933] underline"
                    >
                      Clear All Filters
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Detailed Spotlight Details Card */}
            <div className="md:col-span-7 bg-white rounded-3xl border border-slate-200 p-5 md:p-6 shadow-xs flex flex-col justify-between h-[520px] overflow-hidden relative">
              {/* Top background accent of the spotlight state */}
              <div className="absolute top-0 left-0 right-0 h-1.5 flex">
                <div className="flex-1 bg-[#FF9933]" />
                <div className="flex-1 bg-white" />
                <div className="flex-1 bg-[#138808]" />
              </div>

              <div className="overflow-y-auto pr-1 space-y-4 scrollbar-thin pt-2">
                {/* Header info of state */}
                <div className="flex justify-between items-start gap-4 pb-3 border-b border-slate-100">
                  <div>
                    <span className="text-[9px] uppercase font-mono tracking-widest text-[#FF9933] font-extrabold">
                      {selectedState.type} SPOTLIGHT • {selectedState.zone} ZONE
                    </span>
                    <h3 className="text-xl md:text-2xl font-black text-slate-800 leading-tight">
                      {selectedState.name}
                    </h3>
                    <p className="text-xs text-slate-400 italic mt-0.5">Established: {selectedState.established}</p>
                  </div>

                  <div className="w-12 h-12 bg-slate-900/5 text-[#000080] border border-slate-200/50 rounded-2xl flex items-center justify-center font-black text-base shrink-0 select-none">
                    {selectedState.name.split(' ').map(n => n[0]).join('')}
                  </div>
                </div>

                {/* Subtitle description */}
                <div className="p-3 bg-slate-50/70 rounded-2xl border border-slate-100 text-xs text-slate-600 leading-relaxed font-normal">
                  {selectedState.description}
                </div>

                {/* Double stats grid: Capital, Area, Population, Languages */}
                <div className="grid grid-cols-2 gap-3" id="spotlight-quick-facts">
                  <div className="p-2.5 bg-amber-50/40 rounded-xl border border-amber-100/50">
                    <span className="text-[9px] text-slate-400 uppercase font-mono font-bold block">Capital City</span>
                    <span className="text-xs font-extrabold text-[#FF9933]">{selectedState.capital}</span>
                  </div>
                  <div className="p-2.5 bg-emerald-50/40 rounded-xl border border-emerald-100/50">
                    <span className="text-[9px] text-slate-400 uppercase font-mono font-bold block">Population size</span>
                    <span className="text-xs font-extrabold text-[#138808]">{selectedState.population}</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[9px] text-slate-400 uppercase font-mono font-bold block">Landmass Area</span>
                    <span className="text-xs font-bold text-slate-700 font-mono">{selectedState.area}</span>
                  </div>
                  <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[9px] text-slate-400 uppercase font-mono font-bold block">Spoken Languages</span>
                    <span className="text-[11px] font-bold text-slate-700 truncate block">{selectedState.languages.join(', ')}</span>
                  </div>
                </div>

                {/* Real-time Weather Climatology Banner */}
                {weatherData && (
                  <div className="p-3 bg-blue-50/50 border border-blue-100/60 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-white rounded-xl shadow-xs text-xs flex items-center justify-center border border-blue-100 select-none shrink-0 w-8 h-8">
                        🛰️
                      </div>
                      <div>
                        <span className="text-[9px] uppercase font-mono tracking-wider text-blue-600 block font-black leading-none">
                          Real-Time Climate Intel • {selectedState.capital}
                        </span>
                        {weatherData.loading ? (
                          <span className="text-[11px] text-slate-505 font-medium animate-pulse flex items-center gap-1 mt-1 leading-none">
                            <Loader2 size={10} className="animate-spin" /> Querying Open-Meteo payload...
                          </span>
                        ) : weatherData.error ? (
                          <span className="text-[11px] text-slate-400 font-medium font-sans mt-0.5 block leading-none">
                            {weatherData.error}
                          </span>
                        ) : (
                          <span className="text-xs font-extrabold text-slate-800 flex items-center gap-1 mt-0.5">
                            {getWeatherDescription(weatherData.code).desc} | <strong className="text-blue-700">{weatherData.temp}°C</strong>
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {!weatherData.loading && !weatherData.error && (
                      <div className="flex items-center gap-1.5 text-[10px] bg-white/80 border border-slate-200/40 px-2 rounded-xl py-0.5">
                        <span className="text-slate-500 font-medium">Wind: <strong className="text-slate-700 font-mono font-bold">{weatherData.wind} km/h</strong></span>
                        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                        <span className="text-emerald-700 font-black uppercase tracking-wider text-[8px] font-mono">Live</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Bullet Highlights */}
                <div>
                  <h4 className="text-xs font-extrabold text-slate-700 flex items-center gap-1.5 mb-2 uppercase tracking-wider">
                    <Info size={12} className="text-[#FF9933]" /> Unique Historical Facts
                  </h4>
                  <ul className="space-y-1.5">
                    {selectedState.highlights.map((h, idx) => (
                      <li key={idx} className="text-xs text-slate-600 pl-4 relative before:content-[''] before:absolute before:left-1 before:top-2 before:w-1.5 before:h-1.5 before:bg-[#FF9933] before:rounded-full">
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Spots, Dishes, Festivals Bento Inner Section */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 border-t border-slate-100 pt-3.5">
                  <div>
                    <h5 className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest flex items-center gap-1 mb-1">
                      <MapPin size={10} className="text-[#000080]" /> Sights
                    </h5>
                    <div className="flex flex-wrap gap-1">
                      {selectedState.spots.map((s, i) => (
                        <span key={i} className="text-[9px] font-semibold bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded-md border border-slate-200">
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest flex items-center gap-1 mb-1">
                      <Utensils size={10} className="text-[#FF9933]" /> Food
                    </h5>
                    <div className="flex flex-wrap gap-1">
                      {selectedState.dishes.map((d, i) => (
                        <span key={i} className="text-[9px] font-semibold bg-amber-50 text-amber-800 px-1.5 py-0.5 rounded-md border border-amber-100">
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h5 className="text-[10px] font-extrabold text-slate-500 uppercase tracking-widest flex items-center gap-1 mb-1">
                      <Calendar size={10} className="text-[#138808]" /> Festivals
                    </h5>
                    <div className="flex flex-wrap gap-1">
                      {selectedState.festivals.map((f, i) => (
                        <span key={i} className="text-[9px] font-semibold bg-emerald-50 text-emerald-800 px-1.5 py-0.5 rounded-md border border-emerald-100">
                          {f}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* Bot prompt generation helper */}
              <div className="mt-3 pt-3 border-t border-slate-100 shrink-0 flex items-center justify-between text-xs">
                <span className="text-slate-400 font-medium">Want to ask our AI guide about {selectedState.name}?</span>
                <button
                  onClick={() => handleSendChatMessage(`Tell me more about the tourist history and local culture of ${selectedState.name}.`)}
                  className="inline-flex items-center gap-1 px-3 py-1 bg-slate-900 hover:bg-slate-800 text-white font-bold rounded-lg text-[10px] transition-all"
                >
                  <Sparkles size={10} className="text-[#FF9933] animate-pulse" /> Ask AI Guide
                </button>
              </div>
            </div>

          </div>

          {/* Row C: Dynamic City/District research box & National Symbols gallery */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            
            {/* Dynamic District research form (Bento card) */}
            <div className="md:col-span-7 bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs uppercase font-extrabold tracking-widest text-[#138808] flex items-center gap-1">
                    <Compass size={12} /> Live district explorer
                  </span>
                  <span className="text-[9px] font-mono text-slate-400 bg-slate-100 px-2 rounded-md py-0.5">Gemini 3.5 AI</span>
                </div>
                <h3 className="text-lg font-black text-slate-800 leading-tight mb-2">
                  Lookup Any State, City, or Local District
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed max-w-lg">
                  India has over 780+ districts. Enter any municipality, city, or historic district (e.g., "Kanchipuram", "Kutch", "Wayanad", "Darjeeling", "Mathura") to generate an instant cultural report.
                </p>

                {/* Form input */}
                <form onSubmit={handleCitySearch} className="flex gap-2 mt-4 relative z-10">
                  <input
                    type="text"
                    value={citySearchQuery}
                    onChange={(e) => setCitySearchQuery(e.target.value)}
                    placeholder="Enter district/city (e.g. Varanasi, Coorg, Hampi)..."
                    className="flex-1 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-[#138808] rounded-xl px-4 py-2 text-xs focus:outline-hidden transition-all text-slate-800"
                    required
                  />
                  <button
                    type="submit"
                    disabled={loadingCitySearch || !citySearchQuery.trim()}
                    className="px-4 py-2 bg-[#138808] text-white font-bold rounded-xl text-xs hover:bg-[#107307] transition-all flex items-center gap-1.5 shadow-xs disabled:opacity-50"
                  >
                    {loadingCitySearch ? (
                      <>
                        <Loader2 size={12} className="animate-spin" />
                        Exploring...
                      </>
                    ) : (
                      <>
                        <Search size={12} />
                        Explore
                      </>
                    )}
                  </button>
                </form>

                {/* Suggestions chips */}
                <div className="mt-3 flex flex-wrap gap-1.5 items-center">
                  <span className="text-[10px] text-slate-400 font-bold uppercase mr-1">Tours:</span>
                  {["Varanasi", "Udaipur", "Alleppey", "Hampi", "Kargil"].map((chip) => (
                    <button
                      key={chip}
                      type="button"
                      onClick={() => handleQuickCityClick(chip)}
                      className="text-[9px] font-bold px-2 py-0.5 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-md border border-slate-200/50 transition-all font-mono"
                    >
                      +{chip}
                    </button>
                  ))}
                </div>
              </div>

              {/* Outer display panel for results */}
              <div className="mt-4 pt-4 border-t border-slate-100 min-h-[140px] max-h-[220px] overflow-y-auto">
                {loadingCitySearch ? (
                  <div className="flex flex-col items-center justify-center py-8 text-center text-slate-400">
                    <Loader2 size={24} className="text-[#FF9933] animate-spin mb-2" />
                    <p className="text-xs font-medium animate-pulse">Sifting archives of Bharat for legendary logs...</p>
                  </div>
                ) : citySearchResult ? (
                  <div className="text-xs text-slate-700 leading-relaxed font-normal whitespace-pre-wrap">
                    {citySearchResult}
                  </div>
                ) : citySearchError ? (
                  <div className="p-3 bg-rose-50 border border-rose-100 rounded-2xl text-[11px] text-rose-800">
                    {citySearchError}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center py-6 text-center text-slate-400 select-none">
                    <Compass size={32} className="text-slate-300 mb-1" />
                    <p className="text-xs">Your real-time generated city guide will appear here.</p>
                  </div>
                )}
              </div>
            </div>

            {/* National Symbols compact grid gallery */}
            <div className="md:col-span-5 bg-white rounded-3xl border border-slate-200 p-5 shadow-xs flex flex-col justify-between">
              <div>
                <h3 className="text-sm font-black text-slate-400 uppercase tracking-widest mb-3">
                  National Emblems
                </h3>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="p-2 bg-amber-50/50 rounded-xl border border-amber-100/60">
                    <span className="text-[9px] text-amber-700 font-extrabold uppercase block font-mono">Animal</span>
                    <span className="font-bold text-slate-800">{INDIA_OVERVIEW.nationalAnimal}</span>
                  </div>
                  <div className="p-2 bg-blue-50/50 rounded-xl border border-blue-100/60">
                    <span className="text-[9px] text-blue-700 font-extrabold uppercase block font-mono">Bird</span>
                    <span className="font-bold text-slate-800">{INDIA_OVERVIEW.nationalBird}</span>
                  </div>
                  <div className="p-2 bg-emerald-50/50 rounded-xl border border-emerald-100/60">
                    <span className="text-[9px] text-emerald-700 font-extrabold uppercase block font-mono">Flower</span>
                    <span className="font-bold text-slate-800">{INDIA_OVERVIEW.nationalFlower}</span>
                  </div>
                  <div className="p-2 bg-orange-50/50 rounded-xl border border-orange-100/60">
                    <span className="text-[9px] text-orange-700 font-extrabold uppercase block font-mono">Fruit</span>
                    <span className="font-bold text-slate-800">{INDIA_OVERVIEW.nationalFruit}</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[9px] text-slate-400 font-bold uppercase block font-mono">Tree</span>
                    <span className="font-bold text-slate-800">{INDIA_OVERVIEW.nationalTree}</span>
                  </div>
                  <div className="p-2 bg-slate-50 rounded-xl border border-slate-100">
                    <span className="text-[9px] text-slate-400 font-bold uppercase block font-mono">River</span>
                    <span className="font-bold text-slate-800">{INDIA_OVERVIEW.nationalRiver}</span>
                  </div>
                </div>

                {/* Flag definition popup details */}
                <div className="bg-slate-50 rounded-2xl border border-slate-100 p-2.5 mt-3 text-[10px] text-slate-500 leading-normal">
                  <div className="flex gap-1.5 mb-1 text-slate-700 font-extrabold">
                    <span>🇮🇳</span> The Tricolor Standard (Tiranga)
                  </div>
                  <div className="space-y-1">
                    <p><span className="text-[#FF9933] font-bold">Saffron:</span> {INDIA_OVERVIEW.flagColors.saffron}</p>
                    <p><span className="text-slate-400 font-bold">White:</span> {INDIA_OVERVIEW.flagColors.white}</p>
                    <p><span className="text-[#138808] font-bold">Green:</span> {INDIA_OVERVIEW.flagColors.green}</p>
                  </div>
                </div>
              </div>

              {/* Rapid Trivia Link redirect */}
              <div className="mt-2.5 pt-2 border-t border-slate-100 flex items-center justify-between">
                <span className="text-[10px] text-slate-400">Ashok Chakra: 24 spokes in navy blue.</span>
                <span className="text-[10px] text-[#000080] font-bold">Satyameva Jayate</span>
              </div>
            </div>

          </div>

          {/* Row C2: National RTO Directory & District Registry */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs flex flex-col gap-6 relative overflow-hidden">
            {/* Background design flag lines */}
            <div className="absolute right-0 top-0 w-44 h-44 bg-blue-50/45 rounded-full filter blur-3xl pointer-events-none" />
            
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-4 border-b border-slate-100">
              <div>
                <span className="text-[10px] uppercase font-extrabold tracking-widest text-[#000080] bg-blue-50 text-blue-800 px-2.5 py-1 rounded-md inline-flex items-center gap-1">
                  🚗 Vahan Directory
                </span>
                <h3 className="text-lg font-black text-slate-800 leading-tight mt-1.5 flex items-center gap-1.5">
                  District RTO Codes & Vehicle Registry
                </h3>
                <p className="text-xs text-slate-500 max-w-2xl mt-0.5">
                  Explore and find any official Indian District RTO code details. Select state codes, search by district or registration prefix, or request an AI-generated digital Sarathi ledger.
                </p>
              </div>

              {/* Stats badges */}
              <div className="flex items-center gap-2 font-mono text-[10px] text-slate-500 font-bold shrink-0">
                <span className="bg-slate-50 border border-slate-200/60 px-2 py-1 rounded-lg">36 States/UTs Represented</span>
                <span className="bg-slate-50 border border-slate-200/60 px-2 py-1 rounded-lg">Real-Time Sarathi Link</span>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Search & Directory listing column */}
              <div className="lg:col-span-7 flex flex-col gap-4">
                
                {/* Search box & filter header */}
                <div className="flex flex-col sm:flex-row gap-2.5">
                  <div className="relative flex-1">
                    <Search size={14} className="absolute left-3 top-3.5 text-slate-400" />
                    <input
                      type="text"
                      value={rtoSearchQuery}
                      onChange={(e) => setRtoSearchQuery(e.target.value)}
                      placeholder="Search RTO (e.g. MH12, DL-03, Pune, Vadodara)..."
                      className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 rounded-xl text-xs focus:outline-hidden transition-all text-slate-800"
                    />
                  </div>

                  <select
                    value={rtoSelectedState}
                    onChange={(e) => setRtoSelectedState(e.target.value)}
                    className="sm:w-56 bg-slate-50 border border-slate-200 hover:border-slate-300 focus:border-blue-500 rounded-xl px-3 py-2.5 text-xs text-slate-800 focus:outline-hidden font-bold transition-all"
                  >
                    <option value="All">All States / UTs</option>
                    {STATE_RTO_PREFIXES.map((prefixData) => (
                      <option key={prefixData.prefix} value={prefixData.state}>
                        ({prefixData.prefix}) {prefixData.state}
                      </option>
                    ))}
                  </select>
                </div>

                {/* State Prefix Reference strip */}
                <div className="flex items-center gap-2 pb-1 overflow-x-auto no-scrollbar scroll-smooth">
                  <span className="text-[10px] font-mono font-black text-slate-400 uppercase shrink-0">Quick Filter:</span>
                  <button
                    type="button"
                    onClick={() => setRtoSelectedState('All')}
                    className={`text-[9px] font-mono px-2 py-1 rounded border shrink-0 transition-all font-bold cursor-pointer ${
                      rtoSelectedState === 'All' 
                        ? 'bg-blue-600 text-white border-blue-600' 
                        : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200/80'
                    }`}
                  >
                    ALL
                  </button>
                  {STATE_RTO_PREFIXES.slice(0, 16).map((pref) => (
                    <button
                      key={pref.prefix}
                      type="button"
                      onClick={() => setRtoSelectedState(pref.state)}
                      className={`text-[9px] font-mono px-2 py-1 rounded border shrink-0 transition-all font-bold cursor-pointer ${
                        rtoSelectedState === pref.state 
                          ? 'bg-[#000080] text-white border-[#000080]' 
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-600 border-slate-200/80'
                      }`}
                    >
                      {pref.prefix}
                    </button>
                  ))}
                  <span className="text-[9px] font-mono text-slate-400 italic shrink-0 pr-1">and more...</span>
                </div>

                {/* Search Results list layout */}
                <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-50">
                  <div className="grid grid-cols-12 gap-1 bg-slate-100 px-4 py-2 border-b border-slate-200 text-[10px] font-black text-slate-500 uppercase tracking-wider font-mono">
                    <span className="col-span-3">RTO Code</span>
                    <span className="col-span-4">District / jurisdiction</span>
                    <span className="col-span-5">State Authority</span>
                  </div>

                  <div className="divide-y divide-slate-100 max-h-[290px] overflow-y-auto bg-white">
                    {filteredRtoData.length > 0 ? (
                      filteredRtoData.map((rto) => (
                        <button
                          key={rto.code}
                          type="button"
                          onClick={() => handleResearchRTO(rto)}
                          className={`w-full grid grid-cols-12 gap-1 px-4 py-2.5 text-left border-0 transition-all text-xs items-center hover:bg-blue-50/40 cursor-pointer ${
                            selectedRtoItem?.code === rto.code ? 'bg-blue-50/80 border-l-4 border-[#000080] pl-3' : ''
                          }`}
                        >
                          <span className="col-span-3 font-mono font-black text-blue-700">{rto.code}</span>
                          <div className="col-span-4 font-semibold text-slate-800">
                            <h6 className="font-extrabold text-slate-800">{rto.district}</h6>
                            <span className="text-[9px] text-slate-400 font-medium block">{rto.officeZone}</span>
                          </div>
                          <span className="col-span-5 text-[11px] text-slate-500 font-medium truncate">{rto.state}</span>
                        </button>
                      ))
                    ) : (
                      <div className="p-8 text-center text-slate-400">
                        <Compass className="mx-auto text-slate-300 animate-pulse mb-1.5" size={28} />
                        <p className="text-xs font-medium">No official index code matching your query locally.</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">Filter by another state or use search keys.</p>
                      </div>
                    )}
                  </div>
                  
                  <div className="bg-slate-50 px-4 py-2 border-t border-slate-200 text-[10px] text-slate-400 font-mono flex justify-between">
                    <span>Showing {filteredRtoData.length} records</span>
                    <span>Database version 2026.1</span>
                  </div>
                </div>

              </div>

              {/* Deep Analysis & Info display column */}
              <div className="lg:col-span-5 bg-slate-50 rounded-2xl border border-slate-200/80 p-5 min-h-[380px] h-full flex flex-col justify-between">
                
                <AnimatePresence mode="wait">
                  {selectedRtoItem ? (
                    <motion.div
                      key={selectedRtoItem.code}
                      initial={{ opacity: 0, y: 5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="space-y-4 flex flex-col justify-between h-full"
                    >
                      <div className="space-y-4">
                        <div className="flex justify-between items-start border-b border-slate-200/60 pb-3">
                          <div>
                            <span className="text-[10px] font-mono text-[#000080] font-black uppercase tracking-wider block">Office Code Card</span>
                            <h4 className="text-xl font-black text-slate-800 tracking-tight flex items-center gap-1.5 font-mono">
                              {selectedRtoItem.code}
                            </h4>
                          </div>
                          <span className="text-[10px] font-mono px-2 py-0.5 bg-white border border-slate-200 text-slate-500 rounded-lg shadow-2xs font-bold">
                            Active registry
                          </span>
                        </div>

                        {/* Specific parameters */}
                        <div className="space-y-2.5">
                          <div>
                            <span className="text-[9px] font-mono uppercase text-slate-400 block font-bold">District / Division</span>
                            <span className="text-sm font-extrabold text-slate-800">{selectedRtoItem.district}</span>
                          </div>
                          <div>
                            <span className="text-[9px] font-mono uppercase text-slate-400 block font-bold">Primary Location / Zone</span>
                            <span className="text-xs text-slate-700 font-semibold">{selectedRtoItem.officeZone}</span>
                          </div>
                          <div>
                            <span className="text-[9px] font-mono uppercase text-slate-400 block font-bold">State Jurisdiction</span>
                            <span className="text-xs text-slate-700 font-semibold">{selectedRtoItem.state}</span>
                          </div>
                        </div>

                        {/* RTO micro analysis block */}
                        <div className="pt-3 border-t border-slate-200/60">
                          {loadingRtoReport ? (
                            <div className="py-6 flex flex-col items-center justify-center text-center text-slate-400">
                              <Loader2 size={22} className="text-blue-600 animate-spin mb-2" />
                              <p className="text-[11px] font-mono animate-pulse">Querying central vahan ledger records...</p>
                            </div>
                          ) : rtoAIReport ? (
                            <div className="max-h-[170px] overflow-y-auto text-[11px] text-slate-600 leading-relaxed bg-white p-3 rounded-xl border border-slate-100 whitespace-pre-wrap font-normal">
                              {rtoAIReport}
                            </div>
                          ) : rtoReportError ? (
                            <p className="text-[11px] text-rose-600">{rtoReportError}</p>
                          ) : (
                            <div className="bg-blue-50/45 p-3 rounded-xl border border-blue-100/40 text-[11px] text-slate-500 leading-normal flex items-start gap-2">
                              <Sparkles size={14} className="text-[#000080] shrink-0 mt-0.5" />
                              <div>
                                <span className="font-bold text-blue-900 block text-[10px]">Verify Jurisdiction & Transport rules?</span>
                                Send the RTO parameters to the Swadeshi AI core to parse precise MoRTH compliance guidelines, test tips, and area mappings.
                              </div>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Request Deep Analysis button */}
                      {!rtoAIReport && !loadingRtoReport && (
                        <button
                          type="button"
                          onClick={() => handleResearchRTO(selectedRtoItem)}
                          className="w-full py-2 bg-[#000080] hover:bg-blue-900 text-white font-bold text-xs rounded-xl shadow-xs transition-colors cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <Sparkles size={12} className="text-amber-200 animate-pulse" />
                          Research Local Office & License Rules
                        </button>
                      )}
                    </motion.div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-12 text-center text-slate-400 select-none my-auto">
                      <div className="p-3 bg-slate-100/80 rounded-2xl border border-slate-200/40 mb-3 text-slate-350 shrink-0">
                        🇮🇳
                      </div>
                      <h4 className="text-sm font-black text-slate-600">No RTO Selected</h4>
                      <p className="text-[11px] leading-normal max-w-xs mt-1">
                        Select any Regional Transport Office code from the index list to explore local administrative series formats, regional zones, or inspect driver license policies.
                      </p>

                      {/* Display a neat visual tutorial on how RTO series are composed */}
                      <div className="mt-6 border-t border-slate-200/70 pt-4 w-full text-left space-y-2">
                        <span className="text-[9px] font-black font-mono text-slate-400 uppercase tracking-widest block">Standard Composition Pattern:</span>
                        <div className="grid grid-cols-4 gap-1.5 font-mono text-center text-[10px]">
                          <div className="p-1 bg-orange-50 rounded border border-orange-100">
                            <span className="text-orange-700 font-bold block text-[9px]">MH</span>
                            <span className="text-[8px] text-slate-400">State</span>
                          </div>
                          <div className="p-1 bg-blue-50 rounded border border-blue-100">
                            <span className="text-blue-700 font-bold block text-[9px]">12</span>
                            <span className="text-[8px] text-slate-400">District</span>
                          </div>
                          <div className="p-1 bg-emerald-50 rounded border border-emerald-100">
                            <span className="text-emerald-700 font-bold block text-[9px]">BY</span>
                            <span className="text-[8px] text-slate-400">Series</span>
                          </div>
                          <div className="p-1 bg-slate-100 rounded border border-slate-200">
                            <span className="text-slate-600 font-bold block text-[9px]">5991</span>
                            <span className="text-[8px] text-slate-400">Unique</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </AnimatePresence>

              </div>

            </div>
          </div>

          {/* Row D: Indian Defence Forces Command Console */}
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs relative overflow-hidden flex flex-col justify-between">
            {/* Top Tri-Color bar flag */}
            <div className="absolute top-0 left-0 right-0 h-1.5 flex">
              <div className="flex-1 bg-[#FF9933]" />
              <div className="flex-1 bg-white" />
              <div className="flex-1 bg-[#138808]" />
            </div>

            <div className="relative z-10 flex flex-col gap-4">
              {/* Feature Header */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2.5">
                  <div className="p-2 bg-slate-900 text-amber-500 rounded-2xl border border-slate-800 shrink-0">
                    <Shield size={18} className="animate-pulse text-[#FF9933]" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-[#000080] font-black block leading-none mb-1">National Air, Land & Sea Defences</span>
                    <h3 className="text-lg md:text-xl font-black text-slate-800 leading-tight">
                      Indian Armed Forces Command Console
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-[#FF9933] border border-amber-100 rounded-full text-xs font-bold font-mono">
                  <Target size={12} className="animate-spin-slow" />
                  <span>Sovereign Guard</span>
                </div>
              </div>

              {/* Description helper */}
              <p className="text-xs text-slate-500 leading-relaxed">
                Bharat holds the world's 2nd largest and one of the most technologically advanced military forces. Securely guarded by land, sea, and air commands. View active branches, weapon highlights below, and trigger real-time expert telemetry with the AI chatbot.
              </p>

              {/* Branch Selection Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                {INDIA_DEFENCE_DATA.map((branch) => {
                  const isSec = selectedDefenceBranch === branch.id;
                  return (
                    <button
                      key={branch.id}
                      onClick={() => {
                        setSelectedDefenceBranch(branch.id);
                        setExpandedDefenceAsset('');
                      }}
                      className={`p-3 rounded-2xl border text-left transition-all relative overflow-hidden group cursor-pointer ${
                        isSec 
                          ? `${branch.badgeBg} border-slate-300 shadow-xs font-extrabold` 
                          : 'bg-slate-50/50 hover:bg-slate-50 border-slate-100 hover:border-slate-200 text-slate-700'
                      }`}
                    >
                      <span className="text-[9px] block font-mono font-bold text-slate-400 uppercase leading-none mb-1">
                        {branch.sanskritName}
                      </span>
                      <span className="text-xs font-extrabold block truncate leading-tight group-hover:translate-x-0.5 transition-transform">
                        {branch.name.split(' (')[0]}
                      </span>
                      {isSec && (
                        <div className="absolute right-2.5 top-[14px]">
                          <div className={`w-1.5 h-1.5 rounded-full ${branch.colorTheme}`} />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Selected Branch Detailed panel */}
              {(() => {
                const branch = INDIA_DEFENCE_DATA.find(b => b.id === selectedDefenceBranch);
                if (!branch) return null;
                return (
                  <div className="bg-slate-50/70 rounded-2xl border border-slate-100 p-4 md:p-5 relative overflow-hidden">
                    {/* Top background graphic bar */}
                    <div className="flex flex-col md:flex-row justify-between gap-4 pb-4 border-b border-slate-200/50">
                      <div>
                        {/* Branch Title & Motto */}
                        <div className="flex flex-wrap items-center gap-2">
                          <h4 className={`text-sm md:text-base font-black ${branch.textColor}`}>
                            {branch.name}
                          </h4>
                          <span className={`px-2 py-0.5 rounded-md text-[9px] font-mono tracking-wider font-extrabold uppercase border ${branch.badgeBg}`}>
                            {branch.foundationDate}
                          </span>
                        </div>
                        
                        {/* Motto Banner */}
                        <div className="mt-1.5 flex flex-col md:flex-row gap-1 md:gap-3 text-xs">
                          <p className="font-semibold text-slate-700 font-mono">
                            <span className="text-slate-400 uppercase mr-1 text-[9px] block md:inline">Motto Sanskrit:</span>
                            {branch.motto}
                          </p>
                          <p className="italic text-slate-500 font-normal">
                            <span className="text-slate-400 not-italic uppercase mr-1 text-[9px] block md:inline">English:</span>
                            "{branch.mottoEnglish}"
                          </p>
                        </div>
                      </div>

                      {/* Chief & strength column */}
                      <div className="text-xs md:text-right shrink-0">
                        <p className="text-slate-400 font-mono uppercase text-[9px]">Command head</p>
                        <p className="font-extrabold text-[#000080]">{branch.chiefTitle}</p>
                      </div>
                    </div>

                    {/* Description Paragraph */}
                    <p className="mt-3 text-xs text-slate-600 leading-relaxed font-normal">
                      {branch.description}
                    </p>

                    <p className="mt-2 text-[10px] md:text-[11px] font-mono text-[#138808] font-bold bg-[#138808]/5 p-2.5 rounded-xl border border-[#138808]/10 leading-normal">
                      🛡️ <span className="text-slate-500 uppercase mr-1 font-extrabold text-[9px]">Strength & Role:</span> {branch.roleAndStrength}
                    </p>

                    {/* Two-Column Internal Grid: Key Tactical Assets AND Strategic victories */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      
                      {/* Sub-grid A: Tactical Weapon Assets */}
                      <div>
                        <h5 className="text-[11px] font-black uppercase text-slate-400 tracking-wider mb-2 flex items-center gap-1 pb-1 border-b border-slate-200/50">
                          <Target size={11} className={branch.textColor} /> Key Weapons & Tactical Assets
                        </h5>
                        
                        <div className="space-y-1.5">
                          {branch.keyAssets.map((asset) => {
                            const isExpanded = expandedDefenceAsset === asset.name;
                            return (
                              <div
                                key={asset.name}
                                className={`rounded-xl border transition-all text-xs overflow-hidden ${
                                  isExpanded 
                                    ? 'bg-white border-slate-300 shadow-xs' 
                                    : 'bg-white/50 border-slate-100 hover:border-slate-200'
                                }`}
                              >
                                <button
                                  type="button"
                                  onClick={() => setExpandedDefenceAsset(isExpanded ? '' : asset.name)}
                                  className="w-full text-left p-2.5 flex items-center justify-between font-bold cursor-pointer"
                                >
                                  <div>
                                    <span className="text-slate-800 text-[11px] font-black block">{asset.name}</span>
                                    <span className="text-[9px] text-[#FF9933] font-mono uppercase leading-none mt-0.5 block">{asset.type}</span>
                                  </div>
                                  <ChevronRight size={12} className={`text-slate-400 transition-transform ${isExpanded ? 'rotate-90 text-slate-700' : ''}`} />
                                </button>

                                {isExpanded && (
                                  <div className="px-3 pb-3 pt-2.5 border-t border-slate-100 bg-slate-50 text-[11px] text-slate-600 leading-relaxed font-normal">
                                    <p>{asset.info}</p>
                                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-200/60 pt-2 shrink-0">
                                      <span className="text-[9px] text-slate-400 italic font-mono">Live Telemetry Report</span>
                                      <button
                                        type="button"
                                        onClick={() => handleSendChatMessage(`Tell me about the combat parameters, strategic range, and technical specifications of the Indian military's "${asset.name}" ${asset.type}.`)}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-900 hover:bg-slate-800 text-white rounded-lg text-[9px] font-extrabold transition-all shadow-xs cursor-pointer"
                                      >
                                        <Sparkles size={8} className="text-[#FF9933]" /> AI Spec Report
                                      </button>
                                    </div>
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Sub-grid B: Historical Triumphs */}
                      <div>
                        <h5 className="text-[11px] font-black uppercase text-slate-400 tracking-wider mb-2 flex items-center gap-1 pb-1 border-b border-slate-200/50">
                          <Shield size={11} className="text-[#138808]" /> Historic Strategic Victories
                        </h5>

                        <div className="space-y-1.5">
                          {branch.strategicWins.map((win, idx) => (
                            <div key={idx} className="p-2.5 bg-white rounded-xl border border-slate-100 hover:border-slate-200 transition-all flex flex-col justify-between">
                              <div>
                                <div className="flex justify-between items-start gap-1">
                                  <span className="font-extrabold text-slate-800 text-[11px] block pr-1 leading-tight">{win.battle}</span>
                                  <span className="text-[9px] font-mono text-[#FF9933] bg-amber-50 px-1.5 py-0.5 rounded-sm font-bold border border-amber-100 shrink-0 leading-none">{win.year}</span>
                                </div>
                                <p className="text-[10px] text-slate-500 mt-1 leading-normal font-normal">{win.significance}</p>
                              </div>
                              
                              <button
                                type="button"
                                onClick={() => handleSendChatMessage(`Explain the strategic battle map, commanders involved, and mechanical details of India's historical victory in the "${win.battle}" of ${win.year}.`)}
                                className="mt-2 text-[8px] font-extrabold font-mono text-slate-400 hover:text-[#000080] transition-colors uppercase tracking-widest flex items-center gap-0.5 cursor-pointer text-left self-start"
                              >
                                View Battle Log ✨
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                    </div>

                  </div>
                );
              })()}
              
              {/* Prompt Suggestion Footer */}
              <div className="bg-[#000080]/5 p-3.5 rounded-2xl border border-[#000080]/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2">
                <span className="text-[11px] text-slate-600 font-semibold">Want to view joint operational doctrines or indigenization strategies?</span>
                <button
                  onClick={() => handleSendChatMessage("Give me a comprehensive overview of India's joint command defence posture, the tri-services integrations (Army, Navy, Air Force), and how 'Atmanirbhar Bharat' is accelerating the indigenization of missile tech, naval warships, and fighter crafts.")}
                  className="px-3.5 py-1.5 bg-[#000080] text-white hover:bg-[#000066] font-extrabold rounded-xl text-[10px] transition-all shrink-0 flex items-center gap-1 cursor-pointer"
                >
                  <Sparkles size={11} className="text-[#FF9933] animate-pulse" /> Strategic Briefing
                </button>
              </div>

            </div>
          </div>

          {/* Row E: Dynamic Live Trivia Quiz Widget (Embedded into left columns) */}
          <div className="bg-[#000010] text-white rounded-3xl p-6 shadow-sm border border-slate-800 relative overflow-hidden">
            {/* Background stars / patterns */}
            <div className="absolute right-0 top-0 w-36 h-36 bg-[#FF9933]/15 rounded-full filter blur-2xl pointer-events-none" />
            <div className="absolute left-0 bottom-0 w-36 h-36 bg-[#138808]/15 rounded-full filter blur-2xl pointer-events-none" />

            {/* Header with dynamic rotation controls */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/5 relative z-10">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[10px] font-mono text-[#FF9933] font-bold tracking-widest uppercase mb-1">
                  <Trophy size={13} className="text-[#FF9933]" /> Swadeshi Trivia Game
                </span>
                <h4 className="text-lg font-black text-slate-100">Challenge Your Indian Heritage Wisdom</h4>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-extrabold uppercase ${
                    quizSourceType === 'daily' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                  }`}>
                    {quizSourceType === 'daily' ? '📅 Daily Set' : '✨ AI Live Mode'}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {quizDayLabel}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 shrink-0">
                {quizSourceType !== 'daily' && (
                  <button
                    type="button"
                    onClick={handleLoadDailyQuizDirectly}
                    className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white rounded-lg text-[10px] font-bold font-mono transition-colors border border-slate-800 flex items-center gap-1 cursor-pointer"
                  >
                    📅 Load Today's Deck
                  </button>
                )}
                <button
                  type="button"
                  disabled={loadingQuizGeneration}
                  onClick={handleFetchGeminiQuiz}
                  className="px-2.5 py-1.5 bg-[#FF9933] hover:bg-[#ff881a] text-white disabled:opacity-50 rounded-lg text-[10px] font-bold font-mono transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
                >
                  {loadingQuizGeneration ? (
                    <>
                      <Loader2 size={11} className="animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles size={11} className="text-amber-200" />
                      Dynamic Live Quiz
                    </>
                  )}
                </button>
              </div>
            </div>

            {quizGenerationError && (
              <div className="mb-4 p-3 bg-rose-950/20 text-rose-300 border border-rose-900/30 rounded-xl text-xs leading-tight">
                ⚠️ {quizGenerationError}
              </div>
            )}

            <AnimatePresence mode="wait">
              {!quizFinished ? (
                <motion.div
                  key={quizIndex}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  className="space-y-4"
                >
                  <div className="flex justify-between items-center text-xs font-mono text-slate-400">
                    <span>{!quizFinished ? `Question ${quizIndex + 1} of ${quizQuestions.length}` : 'Quiz Finished'}</span>
                    <span className="text-[10px] text-slate-500 font-medium">Automatic daily selection rotation</span>
                  </div>

                  <p className="text-sm md:text-base font-bold text-slate-200">
                    {quizQuestions[quizIndex]?.question}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-2">
                    {quizQuestions[quizIndex]?.options.map((option) => {
                      let optionBtnStyle = "w-full text-left p-3 rounded-xl border border-slate-700 bg-slate-800/80 hover:bg-slate-800 text-slate-200 text-xs transition-all focus:outline-hidden flex justify-between items-center";

                      if (quizSelectedResult !== null) {
                        if (option === quizQuestions[quizIndex]?.answer) {
                          optionBtnStyle = "w-full text-left p-3 rounded-xl border border-emerald-500 bg-emerald-950/40 text-emerald-300 text-xs flex justify-between items-center font-bold transition-all";
                        } else if (option === quizSelectedResult) {
                          optionBtnStyle = "w-full text-left p-3 rounded-xl border border-rose-500 bg-rose-950/40 text-rose-300 text-xs flex justify-between items-center transition-all";
                        } else {
                          optionBtnStyle = "w-full text-left p-3 rounded-xl border border-slate-800 bg-slate-900/40 text-slate-500 text-xs opacity-50 cursor-not-allowed";
                        }
                      }

                      return (
                        <button
                          key={option}
                          type="button"
                          disabled={quizSelectedResult !== null}
                          onClick={() => handleQuizAnswer(option)}
                          className={optionBtnStyle}
                        >
                          <span>{option}</span>
                          {quizSelectedResult !== null && option === quizQuestions[quizIndex]?.answer && (
                            <CheckCircle2 size={14} className="text-emerald-400 shrink-0" />
                          )}
                          {quizSelectedResult !== null && option === quizSelectedResult && option !== quizQuestions[quizIndex]?.answer && (
                            <AlertCircle size={14} className="text-rose-400 shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {quizShowFact && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 bg-slate-900 border border-slate-800 rounded-2xl text-xs text-slate-300 leading-relaxed font-mono"
                    >
                      <span className="text-[#FF9933] font-bold block mb-1">💡 DID YOU KNOW?</span>
                      {quizQuestions[quizIndex]?.fact}
                    </motion.div>
                  )}

                  {quizSelectedResult !== null && (
                    <div className="flex justify-end pt-2">
                      <button
                        onClick={nextQuizQuestion}
                        className="px-5 py-2 bg-[#FF9933] hover:bg-[#ff881a] text-white rounded-xl text-xs font-bold transition-all shadow-md focus:outline-hidden"
                      >
                        {quizIndex < quizQuestions.length - 1 ? 'Next Question' : 'View Final Score'}
                      </button>
                    </div>
                  )}
                </motion.div>
              ) : (
                <div className="text-center py-6 space-y-4">
                  <div className="w-16 h-16 bg-[#000080]/60 border border-indigo-500/30 rounded-full flex items-center justify-center mx-auto">
                    <span className="text-xl font-bold text-[#FF9933]">{quizScore}/{quizQuestions.length}</span>
                  </div>
                  <div>
                    <h5 className="text-base font-bold text-slate-100">Jai Hind! Test Completed</h5>
                    <p className="text-xs text-slate-400 mt-1 max-w-[340px] mx-auto">
                      You correctly answered {quizScore} out of {quizQuestions.length} questions on public history and state locations of India.
                    </p>
                  </div>
                  <div className="flex justify-center gap-2 pt-2">
                    <button
                      onClick={resetQuiz}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-slate-800 text-slate-200 hover:text-white hover:bg-slate-700 rounded-xl text-xs font-bold transition-all"
                    >
                      <RefreshCw size={12} className="animate-spin-slow" /> Test Again
                    </button>
                    <button
                      onClick={handleFetchGeminiQuiz}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#FF9933] text-white hover:bg-[#ff881a] rounded-xl text-xs font-bold transition-all shadow-xs cursor-pointer"
                    >
                      <Sparkles size={11} className="text-amber-200" /> New AI Wave
                    </button>
                  </div>
                </div>
              )}
            </AnimatePresence>
          </div>

        </div>

        {/* RIGHT COLUMN/BENTO REGION: Dynamic Gemini India Chat Guide (4/12 grid-span) */}
        <div className="col-span-1 lg:col-span-4 bg-[#000080] rounded-3xl p-5 md:p-6 shadow-xl border border-[#000080] flex flex-col justify-between text-white relative min-h-[600px] lg:h-auto overflow-hidden">
          
          {/* Saffron accent flare at top */}
          <div className="absolute top-0 left-0 right-0 h-1.5 bg-[#FF9933]" />

          {/* Chat Header */}
          <div className="shrink-0 pb-4 border-b border-indigo-500/30 relative z-10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#FF9933] via-white to-[#138808] p-0.5 flex items-center justify-center shadow-md shrink-0">
                <div className="w-full h-full rounded-full bg-slate-900 flex items-center justify-center">
                  <Bot size={18} className="text-[#FF9933]" />
                </div>
              </div>
              <div>
                <h3 className="font-extrabold text-slate-100 leading-tight text-sm">Gemini Bharat Guide</h3>
                <p className="text-[#FF9933] text-[10px] font-mono uppercase font-bold tracking-widest mt-0.5">Live Cultural Assistant</p>
              </div>
            </div>

            <span className="text-[8px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 font-bold px-1.5 py-0.5 rounded-full uppercase scale-90">
              ● Online
            </span>
          </div>

          {/* Simple informative summary message panel */}
          <div className="p-2.5 bg-white/5 border border-white/5 rounded-2xl text-[11px] leading-relaxed text-indigo-100 font-medium relative mt-3 mb-2 shrink-0">
            Ask history, local crafts, tribal rituals, stepwell architectures, state politics, or delicious recipes!
          </div>

          {/* Conversation messages center */}
          <div 
            id="chat-scroll-container"
            className="flex-1 overflow-y-auto my-3 pr-1 space-y-4 max-h-[440px] scrollbar-thin relative z-10 text-xs"
          >
            {chatMessages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div 
                  key={msg.id}
                  className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                >
                  <span className="text-[9px] text-slate-300 mb-1 font-mono">{msg.role === 'user' ? 'You' : 'Tiranga AI'} • {msg.timestamp}</span>
                  <div className={`p-3 rounded-2xl max-w-[88%] text-xs leading-relaxed font-normal ${
                    isUser 
                      ? 'bg-gradient-to-l from-[#FF9933] to-amber-600 text-white rounded-tr-none border border-[#FF9933]/20 shadow-xs' 
                      : 'bg-white/10 text-indigo-50 rounded-tl-none border border-white/5 whitespace-pre-wrap'
                  }`}>
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {sendingMessage && (
              <div className="flex flex-col items-start">
                <span className="text-[9px] text-slate-300 mb-1 font-mono">Tiranga AI • Typing</span>
                <div className="p-3 rounded-2xl bg-white/10 text-indigo-100 rounded-tl-none border border-white/5 flex items-center gap-2 max-w-[88%] shadow-xs">
                  <Loader2 size={12} className="animate-spin text-[#FF9933]" />
                  <span className="font-medium animate-pulse text-[10px]">Calling ancient archives...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick interactive search prompt suggestions */}
          <div className="shrink-0 mb-3 space-y-1">
            <p className="text-[9px] uppercase font-mono text-indigo-200 font-extrabold tracking-wider">Example queries:</p>
            <div className="flex flex-wrap gap-1">
              {[
                "Tell me about organic tea cards of Assam",
                "History behind Khajuraho MP carvings?",
                "Suggest 3 popular dishes in Tamil Nadu"
              ].map((rec, i) => (
                <button
                  key={i}
                  disabled={sendingMessage}
                  onClick={() => handleSendChatMessage(rec)}
                  className="text-[9px] text-left bg-white/5 hover:bg-white/10 active:bg-white/15 border border-white/10 p-1.5 rounded-xl transition-all cursor-pointer text-slate-200 block w-full truncate"
                >
                  ✨ {rec}
                </button>
              ))}
            </div>
          </div>

          {/* Input Panel */}
          <div className="mt-auto shrink-0 relative pt-2 border-t border-indigo-500/20">
            <input
              type="text"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSendChatMessage()}
              placeholder="Ask anything about India (States, cities)..."
              disabled={sendingMessage}
              className="w-full bg-white/10 border border-white/20 focus:border-[#FF9933] rounded-2xl py-3 pl-4 pr-12 text-xs text-white placeholder:text-white/40 focus:outline-hidden transition-all disabled:opacity-50 font-normal"
            />
            <button
              onClick={() => handleSendChatMessage()}
              disabled={sendingMessage || !chatInput.trim()}
              className="absolute right-2.5 top-[18px] p-2 bg-[#FF9933] hover:bg-[#ff881a] text-white rounded-xl transition-all shadow-xs shrink-0 disabled:opacity-40"
              title="Send prompt"
            >
              <Send size={12} />
            </button>
          </div>

        </div>

      </main>

      {/* 3. Footer Decorative band with accurate colors */}
      <footer className="mt-auto bg-white border-t border-slate-200 text-slate-500 py-6 text-center text-xs px-4">
        <p className="font-extrabold uppercase text-[10px] tracking-widest text-[#000080]">National Portal of Bharat Explorer</p>
        <p className="mt-1 font-mono text-[9px] text-slate-400">Integrated with Gemini 3.5 Assistant • Dedicated to the magnificent cultural unity of India.</p>
        <p className="mt-2 text-xs font-semibold text-slate-600">Created By <span className="font-bold text-[#000080]">DHRUV SAGAR</span></p>
        
        {/* Decorative Tiranga flex bar */}
        <div className="w-60 h-2 flex mx-auto gap-0.5 mt-4 rounded-full overflow-hidden">
          <div className="flex-1 bg-[#FF9933]" />
          <div className="flex-1 bg-slate-200" />
          <div className="flex-1 bg-[#138808]" />
        </div>
      </footer>
    </div>
  );
}
