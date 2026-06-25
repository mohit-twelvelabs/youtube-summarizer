import youtubedl from 'youtube-dl-exec';
import { TwelveLabs } from 'twelvelabs-js';

// Opt-in Pegasus summary backend.
//
// Unlike the OpenAI backend, which summarizes the YouTube subtitle text,
// Pegasus watches the video itself (visual + audio) and writes the summary
// from what actually happens on screen. This is useful for videos with poor,
// missing, or auto-generated captions.
//
// To enable it, set SUMMARY_BACKEND=twelvelabs and TWELVELABS_API_KEY in your
// .env file. When unset, the bot keeps using OpenAI exactly as before.

const INDEX_NAME = 'youtube-summarizer';
const MODEL_NAME = 'pegasus1.2';
const PROMPT =
  'Please provide a long summary of this video in Persian language.';

const client = new TwelveLabs({ apiKey: process.env.TWELVELABS_API_KEY });

// Resolve (creating once if needed) the index used to store uploaded videos.
const getIndexId = async (): Promise<string> => {
  const page = await client.indexes.list({ page: 1 });
  const existing = (page.data || []).find(
    (index) => index.indexName === INDEX_NAME
  );
  if (existing && existing.id) {
    return existing.id;
  }

  const created = await client.indexes.create({
    indexName: INDEX_NAME,
    models: [{ modelName: MODEL_NAME, modelOptions: ['visual', 'audio'] }]
  });
  return created.id as string;
};

// YouTube URLs are not directly indexable; resolve a direct, publicly
// accessible media URL using the youtube-dl-exec dependency already in the
// project, then hand that URL to Pegasus.
const resolveMediaUrl = async (url: string): Promise<string> => {
  const output = await youtubedl(url, {
    dumpSingleJson: true,
    noCheckCertificates: true,
    noWarnings: true,
    preferFreeFormats: true,
    addHeader: ['referer:youtube.com', 'user-agent:googlebot']
  });
  // @ts-ignore - youtube-dl-exec returns an untyped JSON payload.
  const mediaUrl: string | undefined = output.url || output.formats?.[0]?.url;
  if (!mediaUrl) {
    throw new Error('Could not resolve a direct media URL for the video');
  }
  return mediaUrl;
};

export const twelvelabsHandler = async (url: string) => {
  try {
    const indexId = await getIndexId();
    const videoUrl = await resolveMediaUrl(url);

    const task = await client.tasks.create({ indexId, videoUrl });
    await client.tasks.waitForDone(task.id as string, { sleepInterval: 5 });

    const analysis = await client.analyze({
      videoId: task.videoId as string,
      prompt: PROMPT,
      modelName: MODEL_NAME
    });
    return analysis.data;
  } catch (error) {
    console.error('Error in twelvelabsHandler:', error);
    throw error;
  }
};
