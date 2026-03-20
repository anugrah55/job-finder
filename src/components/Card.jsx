import React from 'react'
import { Bookmark, BookmarkCheck } from 'lucide-react'

const Card = (props) => {
  const handleSaveClick = () => {
    if (props.isSaved) {
      props.onRemove()
    } else {
      props.onSave()
    }
  }

  return (
     <div className="card">
      <div>
        <div className="top">
          <img src={props.brandLogo} alt={props.company} />
          <button 
            onClick={handleSaveClick}
            className={props.isSaved ? 'saved' : ''}
          >
            {props.isSaved ? (
              <>
                Saved <BookmarkCheck size={15} />
              </>
            ) : (
              <>
                Save <Bookmark size={15} />
              </>
            )}
          </button>
        </div>

        <div className="center">
          <h3> {props.company} <span>{props.datePosted}</span> </h3>
          <h2> {props.post} </h2>
          <div className='tag'>
            <h4>{props.tag1}</h4>
            <h4>{props.tag2}</h4>
          </div>
        </div>
      </div>

        <div className="bottom">
          <div>
            <h3>{props.pay}</h3>
            <p>{props.location}</p>
          </div>

          <div>
            <button>Apply Now</button>
          </div>
        </div>
      </div>
  )
}

export default Card
