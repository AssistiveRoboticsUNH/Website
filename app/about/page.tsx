export default function About() {
  return (
    <>
      <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container-xl">
          <h1 className="text-5xl font-bold mb-4">About CARL Lab</h1>
          <p className="text-xl text-gray-300">Understanding and advancing robot learning for assistive applications</p>
        </div>
      </div>

      <div className="container-xl py-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12">
            <h2 className="subsection-heading">Our Mission</h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              The Cognitive Assistive Robotics Lab (CARL) designs innovative learning and perception algorithms that enable robots to understand, predict, and assist human users seamlessly. Our research focuses on developing robust visuomotor policies that can learn from human demonstrations and safely execute complex manipulation tasks in real-world assistive applications.
            </p>
          </div>

          <div className="mb-12">
            <h2 className="subsection-heading">Research Focus Areas</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">🎯 Imitation Learning</h3>
                <p className="text-gray-700">
                  We develop algorithms that enable robots to learn complex manipulation and assistance behaviors from human demonstrations, reducing the need for manual programming.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">👁️ Visuomotor Policies</h3>
                <p className="text-gray-700">
                  Our work on vision-based control enables robots to directly map visual observations to control actions, enabling natural and intuitive task execution.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">🛡️ Safety and Assurance</h3>
                <p className="text-gray-700">
                  We prioritize safety verification and monitoring for deployed policies, ensuring robots can identify unsafe conditions and defer to human oversight.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-3">⚙️ Flow Matching Methods</h3>
                <p className="text-gray-700">
                  Advanced continuous generative methods that learn optimal trajectory distributions, enabling fast and deterministic robot control at inference time.
                </p>
              </div>
            </div>
          </div>

          <div className="mb-12">
            <h2 className="subsection-heading">Location and Contact</h2>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <p className="text-gray-700 mb-2">
                <strong>Office:</strong> Kingsbury Hall, Room S-108
              </p>
              <p className="text-gray-700 mb-2">
                <strong>Institution:</strong> Department of Computer Science, University of New Hampshire
              </p>
              <p className="text-gray-700">
                <strong>Email:</strong> <a href="mailto:arl@cs.unh.edu" className="text-blue-600 hover:text-blue-800">arl@cs.unh.edu</a>
              </p>
            </div>
          </div>

          <div>
            <h2 className="subsection-heading">Collaborations</h2>
            <p className="text-gray-700 mb-4">
              We collaborate with leading robotics research groups and institutions on advancing the state-of-the-art in learning-based robot control and assistive systems.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
