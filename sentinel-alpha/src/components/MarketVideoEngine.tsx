import React, { useState } from 'react';
import { Play, Video, CheckCircle2, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

interface MarketVideoEngineProps {
  stockId: string;
  stockName: string;
}

export function MarketVideoEngine({ stockId, stockName }: MarketVideoEngineProps) {
  const { language, t } = useLanguage();
  const [isGenerating, setIsGenerating] = useState(false);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [status, setStatus] = useState<string>('');

  const translate = (en: string, hi: string, te: string) => {
    if (language === 'HI') return hi;
    if (language === 'TE') return te;
    return en;
  };

  const generateVideo = () => {
    setIsGenerating(true);
    setVideoUrl(null);
    setStatus(t('initializingVideo'));

    // Simulate the time it takes to generate a video
    setTimeout(() => {
      setStatus(t('renderingVideo'));
    }, 1500);

    setTimeout(() => {
      setStatus(t('finalizingVideo'));
    }, 3500);

    setTimeout(() => {
      // Using an animated educational stock market teaching video
      setVideoUrl('https://www.youtube.com/embed/ZCFkWDdmXG8?autoplay=1&mute=1');
      setStatus('');
      setIsGenerating(false);
    }, 5000);
  };

  return (
    <div className="glass-card rounded-2xl border-white/10 overflow-hidden flex flex-col">
      <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/20 flex items-center justify-center border border-indigo-500/30">
            <Video className="w-5 h-5 text-indigo-400" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">{t('animeMasterclass')}</h3>
            <p className="text-sm text-slate-400">{t('animatedGuideFor')} {stockId}</p>
          </div>
        </div>
        {videoUrl && (
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-medium">
            <CheckCircle2 className="w-4 h-4" />
            {t('ready')}
          </div>
        )}
      </div>

      <div className="p-6 flex-1 flex flex-col">
        {!videoUrl && !isGenerating ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-12">
            <div className="w-20 h-20 rounded-full bg-indigo-500/10 flex items-center justify-center mb-6 relative group cursor-pointer" onClick={generateVideo}>
              <div className="absolute inset-0 rounded-full bg-indigo-500/20 animate-ping opacity-75 group-hover:opacity-100 transition-opacity"></div>
              <Play className="w-8 h-8 text-indigo-400 ml-1 relative z-10" />
            </div>
            <h4 className="text-xl font-bold text-white mb-2">{t('generateAnimeExplainer')}</h4>
            <p className="text-slate-400 max-w-md mx-auto mb-8">
              {t('createSimulatedVideo')} {stockName}. {t('noApiKeyRequired')}
            </p>
            <button
              onClick={generateVideo}
              className="px-8 py-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl font-medium transition-all shadow-lg shadow-indigo-500/25 flex items-center gap-2"
            >
              <Video className="w-5 h-5" />
              {t('generateVideo')}
            </button>
          </div>
        ) : isGenerating ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center py-16">
            <div className="relative w-24 h-24 mb-8">
              <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-indigo-500 rounded-full border-t-transparent animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Video className="w-8 h-8 text-indigo-400 animate-pulse" />
              </div>
            </div>
            <h4 className="text-xl font-bold text-white mb-2 animate-pulse">{t('generatingVideo')}</h4>
            <p className="text-indigo-300 font-medium">{status}</p>
            <div className="w-64 h-2 bg-black/40 rounded-full mt-8 overflow-hidden border border-white/5">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 w-1/2 animate-[slide_2s_ease-in-out_infinite_alternate] rounded-full"></div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col">
            <div className="relative rounded-xl overflow-hidden bg-black aspect-video border border-white/10 shadow-2xl shadow-indigo-500/10 group">
              {videoUrl?.includes('youtube.com') ? (
                <iframe
                  src={videoUrl}
                  className="w-full h-full object-cover"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              ) : (
                <video 
                  src={videoUrl!} 
                  controls 
                  autoPlay 
                  muted
                  playsInline
                  className="w-full h-full object-cover"
                  controlsList="nodownload"
                  onError={(e) => {
                    const target = e.target as HTMLVideoElement;
                    if (!target.src.includes('storage.googleapis.com')) {
                      // Fallback to a highly reliable Google CDN video if the stock video fails to load
                      target.src = 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';
                    }
                  }}
                >
                  {t('browserNotSupported')}
                </video>
              )}
            </div>
            <div className="mt-6 flex items-center justify-between">
              <p className="text-sm text-slate-400 flex items-center gap-2">
                <AlertCircle className="w-4 h-4" />
                {t('simulatedPlaceholder')}
              </p>
              <button
                onClick={generateVideo}
                className="px-4 py-2 bg-white/5 hover:bg-white/10 text-white rounded-lg text-sm font-medium transition-colors border border-white/10"
              >
                {t('regenerate')}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
