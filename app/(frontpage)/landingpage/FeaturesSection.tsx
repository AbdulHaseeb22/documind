'use client';
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent } from '@/components/ui/card';
import {
  FileText,
  MessageSquare,
  Brain,
  Shield,
  Sparkles,
  Globe
} from 'lucide-react';

const features = [
  {
    icon: FileText,
    title: 'PDF Upload & Parsing',
    description:
      'Upload any PDF — DocuMind chunks, embeds, and indexes it automatically using LlamaIndex.',
    gradient: 'from-violet-500 to-purple-500'
  },
  {
    icon: Brain,
    title: 'RAG-Powered Answers',
    description:
      'Retrieval-Augmented Generation fetches the most relevant passages before every answer.',
    gradient: 'from-purple-500 to-pink-500'
  },
  {
    icon: MessageSquare,
    title: 'Multi-LLM Chat',
    description:
      'Switch between OpenAI GPT, Claude, and Gemini without changing your workflow.',
    gradient: 'from-indigo-500 to-violet-500'
  },
  {
    icon: Globe,
    title: 'Web Search Tool',
    description:
      'AI autonomously searches the web via Exa when your question goes beyond your documents.',
    gradient: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Shield,
    title: 'Secure & Isolated',
    description:
      'Row-Level Security ensures each user can only access their own documents and chats.',
    gradient: 'from-green-500 to-emerald-500'
  },
  {
    icon: Sparkles,
    title: 'Streaming Responses',
    description:
      'Real-time streaming answers with incremental message saving to Supabase as you read.',
    gradient: 'from-pink-500 to-rose-500'
  }
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export const FeaturesSection: React.FC = () => {
  return (
    <section id="features" className="py-20 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">
            Everything Your Docs Need
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From upload to insight — DocuMind handles parsing, embedding,
            retrieval, and generation in one seamless platform.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div key={index} variants={item}>
                <Card className="group h-full backdrop-blur-sm bg-background/50 border-muted hover:border-primary/50 transition-all duration-300 hover:shadow-2xl hover:shadow-primary/10">
                  <CardContent className="p-8">
                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${feature.gradient} p-3 mb-6 group-hover:scale-110 transition-transform duration-300`}
                    >
                      <Icon className="w-full h-full text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
