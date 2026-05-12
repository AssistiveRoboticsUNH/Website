import Link from 'next/link';
import Hero from '@/components/Hero';
import ResearchHighlight from '@/components/ResearchHighlight';
import PublicationPreview from '@/components/PublicationPreview';

export default function Home() {
  return (
    <>
      <Hero />

      <section className="container-xl py-20">
        <div className="text-center mb-12">
          <h2 className="section-heading">Recent Research</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            We develop robust learning methods for robot control and manipulation through imitation and flow matching.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <ResearchHighlight
            title="Trajectory-Consistent Flow Matching"
            description="Learning continuous velocity fields for robust visuomotor policy control"
            arxiv="2605.08511"
            tags={['Flow Matching', 'Visuomotor Policy', 'Robot Manipulation']}
          />
          <ResearchHighlight
            title="Safety in Visuomotor Policies"
            description="Ensuring safety assurance alongside task success in field robotics applications"
            arxiv="2605.01201"
            tags={['Safety', 'Imitation Learning', 'Field Robotics']}
          />
        </div>
      </section>

      <section className="bg-gray-50 py-20">
        <div className="container-xl">
          <div className="text-center mb-12">
            <h2 className="section-heading">Latest Publications</h2>
          </div>
          <PublicationPreview />
        </div>
      </section>

      <section className="container-xl py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">3</div>
            <p className="text-gray-600">Recent Publications</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">10+</div>
            <p className="text-gray-600">Team Members</p>
          </div>
          <div>
            <div className="text-4xl font-bold text-blue-600 mb-2">∞</div>
            <p className="text-gray-600">Robotic Possibilities</p>
          </div>
        </div>
      </section>
    </>
  );
}
