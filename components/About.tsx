import React from 'react';
import { CodeIcon } from './icons/CodeIcon';

const About: React.FC = () => {
  return (
    <div className="animate-fade-in text-text-primary">
      <h2 className="text-4xl font-bold text-white mb-4">About DevCore AI</h2>
      <p className="text-lg text-text-secondary mb-8">
        An intelligent, integrated environment for modern developers.
      </p>

      <div className="bg-primary border border-border-color rounded-lg p-8 space-y-8">
        <div>
          <h3 className="text-2xl font-semibold text-white mb-3">Our Mission</h3>
          <p className="text-text-primary leading-relaxed">
            DevCore was born from a simple yet powerful idea: productivity tools should be more than just functional—they should be inspiring. Our mission is to provide a seamless, proactive, and engaging platform that anticipates the needs of developers, automates tedious tasks, and makes the process of creation more fluid and enjoyable. We believe in building not just software, but a true partner for your development journey.
          </p>
        </div>

        <div className="border-t border-border-color"></div>

        <div>
          <h3 className="text-2xl font-semibold text-white mb-4">The Founder</h3>
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <div className="relative w-24 h-24 flex-shrink-0">
                <div className="absolute w-full h-full bg-gradient-to-tr from-accent to-violet rounded-full opacity-30 blur-lg"></div>
                <div className="relative w-full h-full bg-secondary rounded-full flex items-center justify-center border-2 border-border-color">
                    <CodeIcon className="w-12 h-12 text-accent"/>
                </div>
            </div>
            <div>
                <h4 className="text-xl font-bold text-white">Nana Kwame Frimpong Anim</h4>
                <p className="text-accent mb-2">Creator of DevCore</p>
                <p className="text-text-primary leading-relaxed">
                  DevCore was created by Nana Kwame Frimpong Anim when he was just 12 years old. With a passion for both artificial intelligence and user-centric design, he envisioned a tool that could make powerful technology accessible and inspiring for everyone. His goal was to build an intelligent partner that could amplify creativity and productivity, proving that great ideas can come from anyone, at any age.
                </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
