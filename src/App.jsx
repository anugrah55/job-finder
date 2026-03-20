import { useState, useEffect } from 'react'
import Card from './components/Card'

const App = () => {
  // State management
  const [jobs, setJobs] = useState([])
  const [searchText, setSearchText] = useState('')
  const [savedJobs, setSavedJobs] = useState([])
  const [viewMode, setViewMode] = useState('All') // 'All' or 'Saved'
  const [loading, setLoading] = useState(true)

  // Fetch jobs using useEffect
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts')
        const posts = await response.json()
        
        // Real companies data with logos and English job titles
        const companiesData = [
          {
            name: "Google",
            logo: "https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg",
            roles: ["Software Engineer", "Frontend Developer", "Backend Engineer", "Product Manager"]
          },
          {
            name: "Apple",
            logo: "https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg",
            roles: ["iOS Developer", "Software Engineer", "Hardware Engineer", "UI/UX Designer"]
          },
          {
            name: "Meta",
            logo: "https://upload.wikimedia.org/wikipedia/commons/0/05/Meta_Platforms_Inc._logo.svg",
            roles: ["React Developer", "Full Stack Engineer", "Data Scientist", "Product Designer"]
          },
          {
            name: "Microsoft",
            logo: "https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg",
            roles: ["Cloud Engineer", "Software Developer", "DevOps Engineer", "AI Engineer"]
          },
          {
            name: "Amazon",
            logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
            roles: ["Backend Engineer", "Cloud Architect", "Data Engineer", "Solutions Architect"]
          },
          {
            name: "Netflix",
            logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
            roles: ["Streaming Engineer", "Frontend Developer", "ML Engineer", "Platform Engineer"]
          },
          {
            name: "Tesla",
            logo: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Tesla_Motors.svg",
            roles: ["Embedded Engineer", "Autonomous Driving Engineer", "Software Engineer", "Systems Engineer"]
          },
          {
            name: "Spotify",
            logo: "https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_without_text.svg",
            roles: ["Audio Engineer", "Backend Developer", "Mobile Developer", "Data Analyst"]
          },
          {
            name: "Uber",
            logo: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.svg",
            roles: ["Platform Engineer", "Mobile Engineer", "Data Scientist", "Backend Developer"]
          },
          {
            name: "Airbnb",
            logo: "https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_Bélo.svg",
            roles: ["Full Stack Engineer", "Frontend Developer", "Data Engineer", "Product Manager"]
          }
        ]
        
        // Map posts to job structure with real company data
        const jobsData = posts.slice(0, 10).map((post, index) => {
          const company = companiesData[index]
          const randomRole = company.roles[Math.floor(Math.random() * company.roles.length)]
          
          return {
            id: post.id,
            brandLogo: company.logo,
            company: company.name,
            datePosted: `${Math.floor(Math.random() * 14) + 1} days ago`,
            post: randomRole,
            tag1: index % 2 === 0 ? 'Full Time' : 'Part Time',
            tag2: ['Junior Level', 'Mid Level', 'Senior Level'][index % 3],
            pay: `$${40 + Math.floor(Math.random() * 40)}/hr`,
            location: ['Remote', 'New York, USA', 'London, UK', 'Bangalore, India', 'San Francisco, USA'][index % 5]
          }
        })
        
        setJobs(jobsData)
        setLoading(false)
      } catch (error) {
        console.error('Error fetching jobs:', error)
        setLoading(false)
      }
    }

    fetchJobs()
  }, [])

  // Save job function
  const saveJob = (job) => {
    if (!savedJobs.find(savedJob => savedJob.id === job.id)) {
      setSavedJobs([...savedJobs, job])
    }
  }

  // Remove job from saved
  const removeJob = (jobId) => {
    setSavedJobs(savedJobs.filter(job => job.id !== jobId))
  }

  // Check if job is saved
  const isJobSaved = (jobId) => {
    return savedJobs.some(job => job.id === jobId)
  }

  // Filter jobs based on search and view mode
  const filteredJobs = () => {
    let jobsToShow = viewMode === 'All' ? jobs : savedJobs
    
    if (searchText) {
      jobsToShow = jobsToShow.filter(job =>
        job.post.toLowerCase().includes(searchText.toLowerCase())
      )
    }
    
    return jobsToShow
  }

  if (loading) {
    return (
      <div className="parent">
        <div className="header">
          <h1>Job Portal 💼</h1>
          <p>Loading jobs...</p>
        </div>
      </div>
    )
  }

  return (
    <div className='parent'>
      {/* Header with search and controls */}
      <div className="header">
        <h1>Job Portal 💼</h1>
        
        {/* Search bar */}
        <div className="search-section">
          <input
            type="text"
            placeholder="Search by job role..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="search-input"
          />
        </div>

        {/* View mode and saved count */}
        <div className="controls">
          <div className="view-toggle">
            <button 
              className={viewMode === 'All' ? 'active' : ''}
              onClick={() => setViewMode('All')}
            >
              All Jobs ({jobs.length})
            </button>
            <button 
              className={viewMode === 'Saved' ? 'active' : ''}
              onClick={() => setViewMode('Saved')}
            >
              Saved Jobs ({savedJobs.length})
            </button>
          </div>
        </div>
      </div>

      {/* Job listings */}
      <div className="jobs-container">
        {filteredJobs().length === 0 ? (
          <div className="no-jobs">
            <h3>No jobs found</h3>
            <p>
              {viewMode === 'Saved' 
                ? "You haven't saved any jobs yet!" 
                : searchText 
                  ? `No jobs match "${searchText}"` 
                  : "No jobs available"
              }
            </p>
          </div>
        ) : (
          filteredJobs().map((job) => (
            <Card 
              key={job.id}
              company={job.company}
              location={job.location}
              brandLogo={job.brandLogo}
              datePosted={job.datePosted}
              post={job.post}
              pay={job.pay}
              tag1={job.tag1}
              tag2={job.tag2}
              onSave={() => saveJob(job)}
              onRemove={() => removeJob(job.id)}
              isSaved={isJobSaved(job.id)}
            />
          ))
        )}
      </div>
    </div>
  )
}

export default App
