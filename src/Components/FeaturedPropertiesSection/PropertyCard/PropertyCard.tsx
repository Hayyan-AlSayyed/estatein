import React from 'react';
import './PropertyCard.css';
import bedroom from '../../../assets/icons/bedroom.png'
import villa from '../../../assets/icons/villa.png'
import bathroom from '../../../assets/icons/bathroom.png'
interface Property {
  id: number;
  title: string;
  description: string;
  image: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  type: string;
}

const PropertyCard: React.FC<{ property: Property }> = ({ property }) => {
  return (
    <div className="property-card">
      <div className="property-image-wrapper">
        <img src={property.image} alt={property.title} className="property-image" />
      </div>

      <div className="property-content">
        <h3 className="property-title">{property.title}</h3>
        <p className="property-description">
          {property.description} <span className="read-more">Read More</span>
        </p>

        <div className="property-tags">
          <div className="tag">
            <i className="icon-bed">
              <img src={bedroom} />
            </i>
            <span>{property.bedrooms}-Bedroom</span>
          </div>
          <div className="tag">
            <i className="icon-bath">
              <img src={bathroom} />
            </i>
            <span>{property.bathrooms}-Bathroom</span>
          </div>
          <div className="tag">
            <i className="icon-villa">
              <img src={villa} />
            </i>
            <span>{property.type}</span>
          </div>
        </div>

        <div className="property-footer">
          <div className="price-container">
            <span className="price-label">Price</span>
            <span className="price-value">{property.price}</span>
          </div>
          <button className="view-details-btn">
            View Property Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
