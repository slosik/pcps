import { ChevronLeft, ChevronRight } from "lucide-react"

interface CarouselControlsProps {
  onPrev: () => void
  onNext: () => void
  currentIndex: number
  total: number
  onGoToSlide: (index: number) => void
}

export function CarouselControls({
  onPrev,
  onNext,
  currentIndex,
  total,
  onGoToSlide
}: CarouselControlsProps) {
  return (
    <>
      <button
        onClick={onPrev}
        className="bg-white/90 backdrop-blur-sm p-2 sm:p-3 rounded-full shadow-lg hover:shadow-xl transition-all text-hotorange hover:bg-hotorange hover:text-white transform hover:scale-110 border border-blue-100"
      >
        <ChevronLeft className="w-4 h-4 sm:w-6 sm:h-6" />
      </button>

      <button
        onClick={onNext}
        className="bg-white/90 backdrop-blur-sm p-2 sm:p-3 rounded-full shadow-lg hover:shadow-xl transition-all text-hotorange hover:bg-hotorange hover:text-white transform hover:scale-110 border border-blue-100"
      >
        <ChevronRight className="w-4 h-4 sm:w-6 sm:h-6" />
      </button>

      <div className="flex justify-center mt-6 sm:mt-8 space-x-2">
        {Array.from({ length: total }).map((_, index) => (
          <button
            key={index}
            onClick={() => onGoToSlide(index)}
            className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all ${
              index === currentIndex ? "bg-hotorange" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </>
  )
}
