export default function About() {
  return (
    <>
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="container">
          <h1>About Us</h1>
        </div>
      </div>

      <div className="container py-16">
        <div className="max-w-3xl">
          <h2>Our Mission</h2>
          <p className="text-lg">
            We are a group of people interested in designing innovative learning and perception algorithms for robots to ensure seamless human-robot interactions in assistive applications.
          </p>

          <h2 className="mt-12">Research Focus</h2>
          <p>
            The Cognitive Assistive Robotics Lab (CARL) develops learning and perception algorithms that enable robots to understand human tasks, learn from demonstrations, and execute complex manipulation and assistance behaviors in real-world environments.
          </p>

          <p className="mt-4">
            Our research spans multiple areas including temporal feature learning from video, policy learning from demonstrations, trajectory learning, human-robot interaction, and safety verification. We focus on creating algorithms that can adapt to real-world variability while maintaining safe and effective human-robot collaboration.
          </p>

          <h2 className="mt-12">Our Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
            <div>
              <h3>Learning from Demonstration</h3>
              <p className="text-sm text-gray-700 mt-2">
                Robots learn complex manipulation and assistance behaviors by observing and analyzing human demonstrations, reducing the need for manual programming.
              </p>
            </div>
            <div>
              <h3>Temporal Feature Extraction</h3>
              <p className="text-sm text-gray-700 mt-2">
                Understanding relationships between spatial features across time to comprehend sequential tasks from video demonstrations.
              </p>
            </div>
            <div>
              <h3>Vision-Based Control</h3>
              <p className="text-sm text-gray-700 mt-2">
                Developing visuomotor policies that directly map visual observations to robot control actions for natural task execution.
              </p>
            </div>
            <div>
              <h3>Safe Deployment</h3>
              <p className="text-sm text-gray-700 mt-2">
                Ensuring learned policies operate safely in real-world environments through verification and monitoring frameworks.
              </p>
            </div>
          </div>

          <h2 className="mt-12">Contact</h2>
          <p>
            <strong>Location:</strong><br/>
            Kingsbury Hall, Room S-108<br/>
            Department of Computer Science<br/>
            University of New Hampshire<br/>
            Durham, NH 03824
          </p>
          <p className="mt-4">
            <strong>Email:</strong><br/>
            <a href="mailto:carl@cs.unh.edu" className="text-blue-700 hover:underline">carl@cs.unh.edu</a>
          </p>
        </div>
      </div>
    </>
  );
}
