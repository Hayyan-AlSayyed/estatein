import React, { useState } from 'react';
import type { ReactNode } from 'react';
import './GenericSlider.css';
import leftArrow from '../../../assets/icons/leftArrow.png'
import RightArrow from '../../../assets/icons/RightArrow.png'
interface GenericSliderProps {
  children: ReactNode[];
  totalItems: number;
  itemsToShow?: number;
  mobileViewAllLink?: string;
  mobileViewAllText?: string;
}

const GenericSlider: React.FC<GenericSliderProps> = ({
  children,
  totalItems,
  mobileViewAllLink,
  mobileViewAllText = "View All"
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const maxIndex = children.length - 1;

  const nextSlide = () => {
    if (currentIndex < maxIndex) setCurrentIndex(prev => prev + 1);
  };

  const prevSlide = () => {
    if (currentIndex > 0) setCurrentIndex(prev => prev - 1);
  };

  return (
    <div className="slider-container">
      <div className="slider-viewport">
        <div
          className="slider-track"
          style={{
            "--current-index": currentIndex
          } as React.CSSProperties}
        >
          {children.map((child, index) => (
            <div key={index} className="slider-item">
              {child}
            </div>
          ))}
        </div>
      </div>

      <div className="slider-controls-container">
        {mobileViewAllLink && (
          <a href={mobileViewAllLink} className="view-all-btn-mobile">{mobileViewAllText}</a>
        )}

        <div className="controls-group">
          <button className="nav-btn prev" onClick={prevSlide} disabled={currentIndex === 0}>
            <img src={leftArrow} alt="Prev" />
          </button>
          <span className="slider-counter">
            {String(currentIndex + 1).padStart(2, '0')} of {String(totalItems).padStart(2, '0')}
          </span>
          <button className="nav-btn next" onClick={nextSlide} disabled={currentIndex >= maxIndex}>
            <img src={RightArrow} alt="Next" />
          </button>
        </div>
      </div>
    </div>
  );
};
export default GenericSlider;


// const GenericSlider: React.FC<GenericSliderProps> = ({
//   children,
//   totalItems,
//   itemsToShow = 1,
//   mobileViewAllLink,
//   mobileViewAllText = "View All"
// }) => {
//   const [currentIndex, setCurrentIndex] = useState(0);

//   const maxIndex = children.length - itemsToShow;

//   const nextSlide = () => {
//     if (currentIndex < maxIndex) {
//       setCurrentIndex(currentIndex + 1);
//     }
//   };

//   const prevSlide = () => {
//     if (currentIndex > 0) {
//       setCurrentIndex(currentIndex - 1);
//     }
//   };

//   return (
//     <div className="slider-container">
//       <div className="slider-viewport">
//         <div
//           className="slider-track"
//           style={{
//             transform: `translateX(-${currentIndex * (100 / itemsToShow)}%)`
//           }}
//         >
//           {children.map((child, index) => (
//             <div
//               key={index}
//               className="slider-item"
//               style={{ flex: `0 0 ${100 / itemsToShow}%` }}
//             >
//               {child}
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="slider-controls-container">
//         {mobileViewAllLink && (
//           <a href={mobileViewAllLink} className="view-all-btn-mobile">{mobileViewAllText}</a>
//         )}

//         <div className="controls-group">
//           <button className="nav-btn prev" onClick={prevSlide} disabled={currentIndex === 0}>
//             <img src={leftArrow} />
//           </button>
//           <span className="slider-counter">
//             {String(currentIndex + 1).padStart(2, '0')} of {String(totalItems).padStart(2, '0')}
//           </span>
//           <button className="nav-btn next" onClick={nextSlide} disabled={currentIndex >= maxIndex}>
//             <img src={RightArrow} />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default GenericSlider;


// GenericSlider.tsx
