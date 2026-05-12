export default function About() {
  return (
    <>
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="container">
          <h1>About</h1>
        </div>
      </div>

      <div className="container py-16">
        <div className="max-w-3xl">
          <h2>Overview</h2>
          <p>
            The Cognitive Assistive Robotics Lab develops learning and perception algorithms for robots to safely execute complex manipulation tasks in assistive applications. We focus on learning-based control, visuomotor policies, and safety verification for real-world deployment.
          </p>

          <h2 className="mt-12">Research Areas</h2>
          <p>
            <strong>Flow Matching:</strong> Continuous generative models for robust trajectory learning and control, addressing the train-test mismatch in velocity field optimization.
          </p>
          <p>
            <strong>Safety Monitoring:</strong> Task-agnostic frameworks for verifying learned policy safety and enabling human intervention in high-risk scenarios.
          </p>
          <p>
            <strong>Visuomotor Learning:</strong> Vision-based policies learned from human demonstrations for robust manipulation under real-world variability.
          </p>

          <h2 className="mt-12">Contact</h2>
          <p>
            Kingsbury Hall, Room S-108<br/>
            Department of Computer Science<br/>
            University of New Hampshire<br/>
            Email: <a href="mailto:arl@cs.unh.edu" className="text-blue-700 hover:underline">arl@cs.unh.edu</a>
          </p>
        </div>
      </div>
    </>
  );
}
