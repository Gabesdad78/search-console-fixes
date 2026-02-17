'use client';

import { useState } from 'react';
import Breadcrumbs from '@/components/Breadcrumbs';
import { 
  Image as ImageIcon, 
  Video, 
  FileText, 
  Wand2, 
  Copy, 
  Check,
  Sparkles
} from 'lucide-react';

interface GeneratedContent {
  imagePrompts: {
    photographic: string;
    illustration: string;
    infographic: string;
  };
  altText: string;
  fileName: string;
  youtubeShorts: string;
  youtubeLong: string;
  titles: string[];
  description: string;
  tags: string[];
}

export default function ToolsPage() {
  const [articleTitle, setArticleTitle] = useState('');
  const [articleContent, setArticleContent] = useState('');
  const [keywords, setKeywords] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generated, setGenerated] = useState<GeneratedContent | null>(null);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const generateContent = async () => {
    if (!articleTitle || !articleContent) return;
    
    setIsGenerating(true);
    
    // Simulate generation delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    const keywordList = keywords.split(',').map(k => k.trim()).filter(Boolean);
    const mainKeyword = keywordList[0] || articleTitle;
    
    setGenerated({
      imagePrompts: {
        photographic: `Professional photography of ${mainKeyword}, clean modern workspace, natural lighting, shallow depth of field, high-quality DSLR shot, editorial style, neutral background, sharp focus on subject`,
        illustration: `Flat vector illustration of ${mainKeyword}, modern tech aesthetic, blue and purple gradient colors, clean lines, minimalist design, suitable for blog header, 16:9 aspect ratio`,
        infographic: `Minimal infographic showing ${mainKeyword} process, clean typography, step-by-step flowchart style, blue accent colors, white background, professional business presentation style`,
      },
      altText: `${articleTitle} - Visual guide showing ${mainKeyword} process and key concepts`,
      fileName: `${mainKeyword.toLowerCase().replace(/\s+/g, '-')}-guide-hero.webp`,
      youtubeShorts: `\n📱 YOUTUBE SHORTS SCRIPT (60-90 seconds)\n\n[0:00-0:05] HOOK: "Stop making this ${mainKeyword} mistake!"\n[0:05-0:20] PROBLEM: Briefly explain the common issue\n[0:20-0:45] SOLUTION: Quick 3-step fix\n[0:45-0:60] CTA: "Follow for more SEO tips!"\n[0:60-0:90] Show quick before/after or tip recap\n`,
      youtubeLong: `\n📺 YOUTUBE VIDEO OUTLINE (3-5 minutes)\n\nINTRO (0:00-0:30)\n- Hook: "Struggling with ${mainKeyword}?"\n- Promise: "I'll show you the exact fix"\n- Credibility: Brief mention of results\n\nPROBLEM (0:30-1:00)\n- Explain why ${mainKeyword} matters\n- Show common mistakes\n- Impact on SEO/traffic\n\nSOLUTION (1:00-3:30)\n- Step 1: [First action]\n- Step 2: [Second action]\n- Step 3: [Third action]\n- Pro tips throughout\n\nCTA (3:30-4:30)\n- Recap key points\n- Ask for subscribe/like\n- Point to related video\n\nOUTRO (4:30-5:00)\n- Final tip\n- End screen with related content\n`,
      titles: [
        `How to Fix ${mainKeyword} in 2024 (Step-by-Step)`,
        `${mainKeyword}: Complete Guide for Beginners`,
        `Stop Making These ${mainKeyword} Mistakes`,
        `${mainKeyword} Tutorial - Fix It in 5 Minutes`,
        `The Ultimate ${mainKeyword} Checklist`,
      ],
      description: `Learn how to fix ${mainKeyword} with our comprehensive step-by-step guide. Perfect for beginners and experienced developers alike. Includes common mistakes to avoid and pro tips.`,
      tags: [
        ...keywordList,
        'SEO',
        'Next.js',
        'Search Console',
        'Tutorial',
        'Web Development',
      ].slice(0, 15),
    });
    
    setIsGenerating(false);
  };

  const copyToClipboard = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const CopyButton = ({ text, field }: { text: string; field: string }) => (
    <button
      onClick={() => copyToClipboard(text, field)}
      className="p-2 text-gray-500 hover:text-primary-600 transition-colors"
      title="Copy to clipboard"
    >
      {copiedField === field ? (
        <Check className="w-4 h-4 text-green-500" />
      ) : (
        <Copy className="w-4 h-4" />
      )}
    </button>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Breadcrumbs items={[{ name: 'Tools', href: '/tools' }]} />

        {/* Header */}
        <div className="mt-8 mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Content Creation Tools
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl">
            Generate AI image prompts, YouTube scripts, and SEO-optimized metadata for your articles. 
            These tools help you create consistent, high-quality content.
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white rounded-xl border border-gray-200 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-primary-600" />
            Article Information
          </h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Article Title
              </label>
              <input
                type="text"
                value={articleTitle}
                onChange={(e) => setArticleTitle(e.target.value)}
                placeholder="e.g., How to Fix Crawl Errors in Search Console"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Article Content (brief summary or key points)
              </label>
              <textarea
                value={articleContent}
                onChange={(e) => setArticleContent(e.target.value)}
                placeholder="Paste a brief summary of your article content..."
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Keywords (comma-separated)
              </label>
              <input
                type="text"
                value={keywords}
                onChange={(e) => setKeywords(e.target.value)}
                placeholder="e.g., search console, crawl errors, SEO fix"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:border-primary-500 focus:ring-2 focus:ring-primary-200 outline-none"
              />
            </div>
            <button
              onClick={generateContent}
              disabled={!articleTitle || !articleContent || isGenerating}
              className="w-full md:w-auto px-6 py-3 bg-primary-600 text-white font-semibold rounded-lg hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="w-5 h-5 animate-pulse" />
                  Generating...
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  Generate Content
                </>
              )}
            </button>
          </div>
        </div>

        {/* Results */}
        {generated && (
          <div className="space-y-8">
            {/* Image Prompts */}
            <section className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-primary-600" />
                AI Image Prompts
              </h2>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Photographic Style</span>
                    <CopyButton text={generated.imagePrompts.photographic} field="photo" />
                  </div>
                  <p className="text-gray-600 text-sm">{generated.imagePrompts.photographic}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Illustration Style</span>
                    <CopyButton text={generated.imagePrompts.illustration} field="illustration" />
                  </div>
                  <p className="text-gray-600 text-sm">{generated.imagePrompts.illustration}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Infographic Style</span>
                    <CopyButton text={generated.imagePrompts.infographic} field="infographic" />
                  </div>
                  <p className="text-gray-600 text-sm">{generated.imagePrompts.infographic}</p>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">SEO Image Details</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Recommended Alt Text</span>
                      <CopyButton text={generated.altText} field="alt" />
                    </div>
                    <p className="text-gray-600 text-sm">{generated.altText}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Recommended File Name</span>
                      <CopyButton text={generated.fileName} field="filename" />
                    </div>
                    <p className="text-gray-600 text-sm font-mono">{generated.fileName}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* YouTube Content */}
            <section className="bg-white rounded-xl border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <Video className="w-5 h-5 text-primary-600" />
                YouTube Content
              </h2>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Shorts Script (60-90s)</span>
                    <CopyButton text={generated.youtubeShorts} field="shorts" />
                  </div>
                  <pre className="text-gray-600 text-sm whitespace-pre-wrap font-mono">
                    {generated.youtubeShorts}
                  </pre>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-700">Long Video Outline (3-5min)</span>
                    <CopyButton text={generated.youtubeLong} field="long" />
                  </div>
                  <pre className="text-gray-600 text-sm whitespace-pre-wrap font-mono">
                    {generated.youtubeLong}
                  </pre>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Video Metadata</h3>
                <div className="space-y-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <span className="text-sm font-medium text-gray-700 block mb-2">Title Options</span>
                    <ul className="space-y-2">
                      {generated.titles.map((title, i) => (
                        <li key={i} className="flex items-center justify-between">
                          <span className="text-gray-600 text-sm">{title}</span>
                          <CopyButton text={title} field={`title-${i}`} />
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Description</span>
                      <CopyButton text={generated.description} field="desc" />
                    </div>
                    <p className="text-gray-600 text-sm">{generated.description}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-gray-700">Tags</span>
                      <CopyButton text={generated.tags.join(', ')} field="tags" />
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {generated.tags.map((tag, i) => (
                        <span key={i} className="px-2 py-1 bg-primary-100 text-primary-700 text-xs rounded">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
