export default function About() {
  return (
    <>
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="container">
          <h1>About Us</h1>
        </div>
      </div>

      <div className="container py-16">
        <section className="mb-20">
          <div className="max-w-4xl">
            <h2 className="text-4xl font-bold text-[#1a3a52] mb-6">Our Mission</h2>
            <p className="text-xl text-gray-700 leading-relaxed">
              We are a group of researchers interested in designing innovative learning and perception algorithms for robots to ensure seamless human-robot interactions in assistive applications.
            </p>
          </div>
        </section>

        <section className="mb-20">
          <div className="max-w-4xl">
            <h2 className="text-4xl font-bold text-[#1a3a52] mb-8">About CARL Lab</h2>
            <p className="text-lg text-gray-700 mb-6 leading-relaxed">
              The Cognitive Assistive Robotics Lab (CARL) develops learning and perception algorithms that enable robots to understand human tasks, learn from demonstrations, and execute complex manipulation and assistance behaviors in real-world environments.
            </p>

            <p className="text-lg text-gray-700 leading-relaxed">
              Our research spans multiple areas including temporal feature learning from video, policy learning from demonstrations, trajectory learning, human-robot interaction, and safety verification. We focus on creating algorithms that can adapt to real-world variability while maintaining safe and effective human-robot collaboration.
            </p>
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-4xl font-bold text-[#1a3a52] mb-12">Our Research Approach</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-[#cc0000]">
              <h3 className="font-bold text-[#1a3a52] text-lg mb-4">Learning from Demonstration</h3>
              <p className="text-gray-700">
                Robots learn complex manipulation and assistance behaviors by observing and analyzing human demonstrations, reducing the need for manual programming.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-[#cc0000]">
              <h3 className="font-bold text-[#1a3a52] text-lg mb-4">Temporal Feature Extraction</h3>
              <p className="text-gray-700">
                Understanding relationships between spatial features across time to comprehend sequential tasks from video demonstrations.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-[#cc0000]">
              <h3 className="font-bold text-[#1a3a52] text-lg mb-4">Vision-Based Control</h3>
              <p className="text-gray-700">
                Developing visuomotor policies that directly map visual observations to robot control actions for natural task execution.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-[#cc0000]">
              <h3 className="font-bold text-[#1a3a52] text-lg mb-4">Safe Deployment</h3>
              <p className="text-gray-700">
                Ensuring learned policies operate safely in real-world environments through verification and monitoring frameworks.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-gradient-to-br from-[#1a3a52] to-[#2c5aa0] text-white rounded-lg shadow-lg p-12">
          <h2 className="text-3xl font-bold mb-8">Contact CARL Lab</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="font-semibold mb-4 text-lg">Physical Location</h3>
              <p className="opacity-90 mb-2">Kingsbury Hall, Room S-108</p>
              <p className="opacity-90 mb-2">Department of Computer Science</p>
              <p className="opacity-90 mb-2">University of New Hampshire</p>
              <p className="opacity-90">Durham, NH 03824</p>
            </div>
            <div>
              <h3 className="font-semibold mb-4 text-lg">Get in Touch</h3>
              <p className="opacity-90 mb-4">
                Email:<br/>
                <a href="mailto:carl@cs.unh.edu" className="inline-block text-[#99ff99] hover:text-white font-semibold transition">
                  carl@cs.unh.edu
                </a>
              </p>
              <p className="opacity-90">
                PI Contact:<br/>
                <a href="mailto:momotaz.begum@unh.edu" className="inline-block text-[#99ff99] hover:text-white font-semibold transition">
                  momotaz.begum@unh.edu
                </a>
              </p>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
