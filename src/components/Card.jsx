import React from 'react'
import { Bookmark } from 'lucide-react'

const Card = (props) => {
  return (
    <div className="card">
        <div className="top">
          <img src={props.brandLogo} alt="random image" />
          <button>Save <Bookmark className='bookmark-icon' size={15}/></button>
        </div>
        <div className="center">
          <h3>{props.companyName}</h3><span>{props.dateHosted}</span>
          <h2>{props.post}</h2>
          <div className="tags">
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div>
        <div className="bottom">
          <div>
              <h4>${props.payPerHour}/hour</h4>
              <p>{props.location}</p>
          </div>
          <button>Apply Now</button>
        </div>
      </div>
  )
}

export default Card