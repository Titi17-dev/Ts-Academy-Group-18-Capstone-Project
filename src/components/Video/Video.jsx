// React import not required with the new JSX transform
import solarVideo from '../../assets/solar-video.mp4'
import './Video.css'

const Video = () => {
  return (
    <section className="video-section">
      <div className="video-container">
        <video
          src={solarVideo}
          autoPlay
          muted
          loop
          playsInline
          className="solar-video"
        >
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="video-text">
        <h2>How Planetary Data Helps Us Understand Space</h2>
        <p>Planetary science goes beyond images. Comparing <strong>mass,</strong> <strong>diameter,</strong> <strong>gravity,</strong> and <strong>density</strong>, we gain insight into how planets form, behave, and interact within the solar system.</p>
      </div>
    </section>
  )
}

export default Video