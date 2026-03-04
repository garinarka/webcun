import { useApp } from '@/context/AppContext';
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';

export function Navigation() {
  const { 
    currentSection, 
    totalSections, 
    goToNextSection, 
    goToPrevSection, 
    isMuted, 
    toggleMute 
  } = useApp();

  const isFirstSection = currentSection === 0;
  const isLastSection = currentSection === totalSections - 1;

  return (
    <>
      {/* Audio Toggle - Fixed top right */}
      <button
        onClick={toggleMute}
        className="fixed top-4 right-4 z-50 p-3 bg-white/90 backdrop-blur-sm rounded-full shadow-scrapbook hover:shadow-scrapbook-hover transition-all duration-300 hover:scale-110"
        aria-label={isMuted ? 'Unmute' : 'Mute'}
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-pink-500" />
        ) : (
          <Volume2 className="w-5 h-5 text-pink-500" />
        )}
      </button>

      {/* Navigation Buttons - Fixed bottom center */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-4">
        {!isFirstSection && (
          <button
            onClick={goToPrevSection}
            className="nav-button flex items-center gap-2"
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Back</span>
          </button>
        )}

        {/* Progress Dots */}
        <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full">
          {Array.from({ length: totalSections }).map((_, index) => (
            <button
              key={index}
              onClick={() => {
                const { goToSection } = useApp();
                goToSection(index);
              }}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                index === currentSection
                  ? 'bg-pink-500 w-6'
                  : 'bg-pink-200 hover:bg-pink-300'
              }`}
              aria-label={`Go to section ${index + 1}`}
            />
          ))}
        </div>

        {!isLastSection && (
          <button
            onClick={goToNextSection}
            className="nav-button flex items-center gap-2"
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Mobile Progress */}
      <div className="fixed top-4 left-4 z-50 sm:hidden">
        <div className="px-3 py-1.5 bg-white/80 backdrop-blur-sm rounded-full text-sm font-medium text-pink-600">
          {currentSection + 1} / {totalSections}
        </div>
      </div>
    </>
  );
}
