export default function Research() {
  return (
    <>
      <div className="bg-white border-b border-gray-200 py-12">
        <div className="container">
          <h1>Research & Publications</h1>
        </div>
      </div>

      <div className="container py-16">
        <div className="max-w-4xl">
          <h2>Active Research Projects</h2>

          <div className="mb-12">
            <h3>Learning Temporal Features from Video Demonstrations</h3>
            <p className="text-gray-600 mb-3">Investigator: Madison Clark-Turner | Sponsor: NSF IIS 1664554</p>
            <p>
              This project addresses learning temporal features directly from video to understand sequential tasks from human demonstrations. Key research focuses on hierarchical approaches for multi-step sequential tasks and understanding temporal relations from video.
            </p>
          </div>

          <div className="mb-12">
            <h3>Policy Learning for Sequential Tasks from Demonstrations</h3>
            <p className="text-gray-600 mb-3">Investigator: Mostafa Hussein | Sponsor: NSF IIS 1830597</p>
            <p>
              This research tackles learning high-level task policies from video by proposing hierarchical solutions combining automated feature selection with stochastic policy learning. The approach replaces pixel-level data with task-relevant features for improved efficiency.
            </p>
            <p className="text-sm text-gray-600 mt-3">
              Key Publications: Robust Behavior Cloning with Adversarial Demonstration Detection (IROS 2021) • Robust Maximum Entropy Behavior Cloning (NeurIPS 2020)
            </p>
          </div>

          <div className="mb-12">
            <h3>Trajectory Learning from Demonstrations</h3>
            <p className="text-gray-600 mb-3">Investigator: Paul Gesel | Sponsors: NSF IIS 1830597, UNH CoRE</p>
            <p>
              Research focuses on learning motion tasks with robustness to spatial and temporal variations. Three controller learning strategies were developed: regression-based, optimization-based, and inverse optimal control approaches.
            </p>
            <p className="text-sm text-gray-600 mt-3">
              Key Publications: Self-Supervised Visual Motor Skills Via Neural Radiance Fields (IROS 2023) • Learning Stable Dynamics via Iterative Quadratic Programming (ICRA 2023) • Learning to Optimize Control Policies from Human Demonstration (IROS 2021)
            </p>
          </div>

          <div className="mb-12">
            <h3>Care Robot for Older Adults with Dementia</h3>
            <p className="text-gray-600 mb-3">Investigators: Tianyi Gu, Sajay Arthanat, Dain LaRoche | Sponsor: UNH CoRE 2019</p>
            <p>
              Multidisciplinary project developing an autonomous mobile robot using PDDL to generate care plans based on real-time sensor inputs for assisting older adults aging in place.
            </p>
          </div>

          <div className="mb-12">
            <h3>Deep Q-learning for Robot-mediated Behavior Intervention</h3>
            <p className="text-gray-600 mb-3">Investigator: Madison Clark-Turner | Sponsor: NSF IIS 1664554</p>
            <p>
              Project merges deep learning and human-robot interaction by designing deep Q networks for structured sequential tasks, tested on social greeting interventions for children with developmental delays.
            </p>
          </div>

          <div className="mb-12">
            <h3>Reward Function Learning from Demonstrations</h3>
            <p className="text-gray-600 mb-3">Investigator: Mostafa Hussein | Sponsor: NSF IIS 1830597</p>
            <p>
              Focuses on learning reward functions in partially observable environments by reducing POMDPs to MDPs and extracting reward functions using MDP-IRL algorithms.
            </p>
          </div>

          <div className="mb-12">
            <h3>Activity Recognition using Interval Temporal Relations</h3>
            <p className="text-gray-600 mb-3">Investigator: Jordan Chadwick</p>
            <p>
              Investigates replacing pixel-based representations with interval temporal relations among observed events, testing approaches on datasets like UCF101.
            </p>
          </div>

          <div className="mb-12">
            <h3>Temporal Context Graph for Policy Selection in Sequential Tasks</h3>
            <p className="text-gray-600 mb-3">Investigators: Estuardo Carpio, Madison Clark-Turner | Sponsors: NSF IIS 1664554, UNH CoRE</p>
            <p>
              Develops temporal context graphs based on Allen's interval temporal algebra for policy selection in tasks with cyclical actions and sequential/parallel relations.
            </p>
            <p className="text-sm text-gray-600 mt-3">
              Key Publications: Leveraging Temporal Reasoning for Policy Selection (ICRA 2019) • Learning Sequential Human-Robot Interaction Tasks from Demonstrations (RoMan 2019)
            </p>
          </div>

          <div>
            <h3>Exercise Sequence Learning from Demonstrations</h3>
            <p className="text-gray-600 mb-3">Home-based neuromotor rehabilitation</p>
            <p className="text-sm text-gray-600">
              Key Publications: Learning-based Agent for Home Neurorehabilitation (ICORR 2017) • Irregular Gait Detection using Wearable Sensors (PETRA 2017) • Learning from Demonstration Framework for Home-based Neuromotor Rehabilitation (RoMAN 2016)
            </p>
          </div>

          <div className="mt-16 border-t border-gray-200 pt-8">
            <h3>Robot Platforms</h3>
            <p className="text-gray-700">
              The lab operates multiple state-of-the-art robot platforms: Boston Dynamics Spot, Hello Robot Stretch3, Franka Research 3, ABB YuMi, Unitree Go1, Sawyer, TurtleBot, Pioneer, Nao, and IRB-120.
            </p>
          </div>
        </div>
      </div>
    </>
  );
}
