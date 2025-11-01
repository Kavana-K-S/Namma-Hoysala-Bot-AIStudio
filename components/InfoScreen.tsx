
import React, { useState, useEffect } from 'react';
import { KEY_FEATURES, TEMPLES } from '../constants';

interface InfoScreenProps {
  onBack: () => void;
  onStartChat: () => void;
  initialTempleId?: string | null;
}

const ArrowLeftIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
    </svg>
);

const ChatBubbleIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H8.25m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0H12m4.125 0a.375.375 0 11-.75 0 .375.375 0 01.75 0zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 01-2.555-.337A5.972 5.972 0 015.41 20.97a5.969 5.969 0 01-.474-.065 4.48 4.48 0 00.978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25z" />
  </svg>
);

const ChevronLeftIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
    </svg>
);

const ChevronRightIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
    </svg>
);

const ShareIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
  </svg>
);

const ArrowUpIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 19.5v-15m0 0l-6.75 6.75M12 4.5l6.75 6.75" />
    </svg>
);


const InfoCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
    return (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-stone-200 h-full">
            <h2 className="text-2xl font-serif font-semibold text-stone-800 mb-4">{title}</h2>
            {children}
        </div>
    );
};

const InfoScreen: React.FC<InfoScreenProps> = ({ onBack, onStartChat, initialTempleId }) => {
  const getInitialIndex = () => {
    if (initialTempleId) {
      const index = TEMPLES.findIndex(t => t.id === initialTempleId);
      return index !== -1 ? index : 0;
    }
    return 0;
  };

  const [currentIndex, setCurrentIndex] = useState(getInitialIndex);
  const [shareFeedback, setShareFeedback] = useState('');
  const [showScrollButton, setShowScrollButton] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollButton(true);
      } else {
        setShowScrollButton(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (shareFeedback) {
      const timer = setTimeout(() => setShareFeedback(''), 2000);
      return () => clearTimeout(timer);
    }
  }, [shareFeedback]);
  
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const handleShare = async () => {
    const temple = TEMPLES[currentIndex];
    const shareUrl = `${window.location.origin}${window.location.pathname}?temple=${temple.id}`;
    const shareData = {
      title: `Discover ${temple.name}`,
      text: `Explore the magnificent ${temple.name}, a masterpiece of Hoysala architecture.`,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      try {
        await navigator.clipboard.writeText(shareUrl);
        setShareFeedback('Link copied to clipboard!');
      } catch (err) {
        console.error('Failed to copy:', err);
        setShareFeedback('Failed to copy link.');
      }
    }
  };

  const goToPrevious = () => {
    setCurrentIndex(prevIndex => (prevIndex === 0 ? TEMPLES.length - 1 : prevIndex - 1));
  };

  const goToNext = () => {
    setCurrentIndex(prevIndex => (prevIndex === TEMPLES.length - 1 ? 0 : prevIndex + 1));
  };

  return (
    <div className="min-h-screen bg-stone-50 text-stone-800 p-4 sm:p-6 md:p-8 relative">
      <header className="flex items-center mb-8 max-w-7xl mx-auto">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-stone-200 transition-colors mr-4">
          <ArrowLeftIcon className="h-6 w-6 text-stone-600" />
        </button>
        <h1 className="text-3xl md:text-4xl font-serif font-bold text-stone-800">
          Discover Hoysala Architecture
        </h1>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 flex flex-col space-y-8">
          <InfoCard title="Key Features">
            <ul className="space-y-2 list-disc list-inside text-stone-700">
              {KEY_FEATURES.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </InfoCard>

          <InfoCard title="Cultural Significance">
            <p className="text-stone-700 leading-relaxed mb-3">
              The Hoysala style is a fusion of Dravidian and Nagara architecture, representing the artistic peak of Karnataka’s medieval era (11th–14th century).
            </p>
            <p className="text-stone-700 leading-relaxed">
              These temples serve as “encyclopedias in stone,” covered in intricate carvings depicting Hindu mythology, nature, and daily life from the period.
            </p>
          </InfoCard>
        </div>

        <div className="lg:col-span-2">
          <InfoCard title="Main Locations">
            <div className="relative w-full max-w-3xl mx-auto">
              <div className="overflow-hidden rounded-lg shadow-lg">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentIndex * 100}%)` }}
                >
                  {TEMPLES.map((temple) => (
                    <div key={temple.id} className="w-full flex-shrink-0">
                      <img
                        src={temple.imageUrl}
                        alt={temple.caption}
                        className="w-full h-auto aspect-[4/3] object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={goToPrevious}
                className="absolute top-1/2 left-2 -translate-y-1/2 transform bg-black/40 text-white p-2 rounded-full hover:bg-black/60 focus:outline-none focus:ring-2 focus:ring-white transition-colors z-10"
                aria-label="Previous image"
              >
                <ChevronLeftIcon className="h-6 w-6" />
              </button>
              <button
                onClick={goToNext}
                className="absolute top-1/2 right-2 -translate-y-1/2 transform bg-black/40 text-white p-2 rounded-full hover:bg-black/60 focus:outline-none focus:ring-2 focus:ring-white transition-colors z-10"
                aria-label="Next image"
              >
                <ChevronRightIcon className="h-6 w-6" />
              </button>
              
              <div className="mt-4 text-center">
                <div className="relative inline-flex items-center gap-2">
                  <p className="font-bold text-lg font-serif text-stone-800">{TEMPLES[currentIndex].name}</p>
                  <button
                    onClick={handleShare}
                    className="p-2 rounded-full hover:bg-stone-200 transition-colors"
                    aria-label="Share temple information"
                  >
                    <ShareIcon className="h-5 w-5 text-stone-600" />
                  </button>

                  {shareFeedback && (
                    <div 
                      className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-stone-800 text-white text-sm rounded-md py-1.5 px-3 shadow-lg whitespace-nowrap"
                      role="alert"
                    >
                      {shareFeedback}
                    </div>
                  )}
                </div>
                <p className="text-stone-600">{TEMPLES[currentIndex].caption}</p>
              </div>


              <div className="mt-6 border-t border-stone-200 pt-6 px-2 text-left">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                          <h3 className="font-semibold font-serif text-lg text-stone-700 mb-2">Historical Significance</h3>
                          <ul className="space-y-2 list-disc list-inside text-stone-600">
                              {TEMPLES[currentIndex].details.significance.map((item, index) => (
                                  <li key={index}>{item}</li>
                              ))}
                          </ul>
                      </div>
                      <div>
                          <h3 className="font-semibold font-serif text-lg text-stone-700 mb-2">Architectural Highlights</h3>
                          <ul className="space-y-2 list-disc list-inside text-stone-600">
                              {TEMPLES[currentIndex].details.highlights.map((item, index) => (
                                  <li key={index}>{item}</li>
                              ))}
                          </ul>
                      </div>
                  </div>
              </div>

              <div className="flex justify-center space-x-2 mt-6">
                {TEMPLES.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`w-3 h-3 rounded-full transition-colors ${
                      currentIndex === index ? 'bg-red-700' : 'bg-stone-300 hover:bg-stone-400'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </InfoCard>
        </div>
      </main>

      {showScrollButton && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-24 right-6 md:bottom-24 md:right-8 bg-stone-700 text-white rounded-full p-3 shadow-lg hover:bg-stone-800 focus:outline-none focus:ring-4 focus:ring-stone-400 transition-opacity duration-300 animate-fade-in"
          aria-label="Scroll to top"
        >
          <ArrowUpIcon className="h-6 w-6" />
        </button>
      )}

      <button
        onClick={onStartChat}
        className="fixed bottom-6 right-6 md:bottom-8 md:right-8 bg-red-700 text-white rounded-full p-4 shadow-2xl hover:bg-red-800 focus:outline-none focus:ring-4 focus:ring-red-300 transform hover:scale-110 transition-all duration-300 flex items-center gap-3 group"
      >
        <ChatBubbleIcon className="h-8 w-8"/>
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 ease-in-out pr-2 font-semibold whitespace-nowrap">Chat with Hoysala Bot</span>
      </button>

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default InfoScreen;
