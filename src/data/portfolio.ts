export const profile = {
  name: 'Mokshagna K.',
  github: 'https://github.com/moksha-hub',
  linkedin: 'https://linkedin.com/in/mokshagnak',
  email: 'mokshagnak004@gmail.com',
}

export const projects = [
  {
    id: 'beatvector',
    name: 'BeatVector',
    type: 'Audio intelligence',
    title: 'Search music by how it sounds.',
    summary: 'An audio sample search engine and production copilot. Retrieve samples by text or audio, narrow results by BPM and key, and get suggestions for harmonically compatible samples.',
    stack: ['Python', 'FastAPI', 'Qdrant', 'Docker', 'DSP'],
    link: 'https://github.com/moksha-hub/beatvector',
  },
  {
    id: 'mm-hsd',
    name: 'MM-HSD',
    type: 'Multimodal machine learning',
    title: 'Read the transcript. Listen to the voice.',
    summary: 'A video classification pipeline that combines text and audio. Whisper produces transcripts, Detoxify supplies text features, and wav2vec2 supplies audio representations for a late-fusion classifier.',
    stack: ['PyTorch', 'Whisper', 'wav2vec2', 'FFmpeg'],
    link: 'https://github.com/moksha-hub/MM-HSD-Paper-Source',
  },
]

export const skillGroups = [
  { title: 'Programming', items: ['Python', 'SQL', 'TypeScript'] },
  { title: 'Machine learning', items: ['PyTorch', 'scikit-learn', 'RoBERTa', 'DistilRoBERTa', 'wav2vec2', 'SHAP'] },
  { title: 'Model testing & prototyping', items: ['Hugging Face Inference', 'Hugging Face Spaces', 'OpenRouter', 'Chatbots', 'Agent prototypes'] },
  { title: 'Data & backend', items: ['FastAPI', 'Qdrant', 'pandas', 'NumPy', 'PySpark', 'PostgreSQL', 'Hive', 'REST APIs'] },
  { title: 'Tools & delivery', items: ['Docker', 'GitHub', 'Google Colab', 'FFmpeg', 'React', 'Figma'] },
]

export const notes = [
  {
    slug: 'searching-by-sound',
    type: 'Audio retrieval',
    title: 'What makes two samples sound alike?',
    intro: 'A practical look at vector similarity, tempo, and key through BeatVector.',
    sections: [
      { title: 'Similarity has more than one meaning', body: 'A producer looking for a soft, brushed snare cares about texture. Someone filling a gap in a drum loop may care more about tempo and transient shape. A useful search interface has to make room for both kinds of intent.' },
      { title: 'Use vectors and metadata together', body: 'BeatVector indexes 384-dimensional acoustic representations in Qdrant. Vector search retrieves candidates by similarity, while metadata filters narrow the search to practical constraints like BPM and musical key. Descriptors such as spectral centroid, RMS energy, and zero-crossing rate provide additional context for each sample.' },
      { title: 'Turn retrieval into a production decision', body: 'A nearby sample is a candidate. A recommendation becomes actionable when it explains where the sample might fit in an arrangement, whether it aligns harmonically, and what the producer might adjust in the mix.' },
    ],
  },
  {
    slug: 'late-fusion',
    type: 'Multimodal ML',
    title: 'Where text and audio meet',
    intro: 'Why late fusion needs careful alignment, clean baselines, and repeatable evaluation.',
    sections: [
      { title: 'Keep each signal inspectable', body: 'The MM-HSD workflow uses transcripts and audio features from the same video. The text branch produces 768-dimensional features, and the audio branch produces 1,024-dimensional representations. Late fusion combines those representations after the branches have processed their inputs.' },
      { title: 'Treat alignment as part of the model', body: 'A classifier can accept feature vectors of the expected shape even when the transcript and the audio belong to different examples. Pairing examples consistently and verifying unimodal routing are essential to understanding what the classifier learned.' },
      { title: 'Make the comparison repeatable', body: 'Evaluate the individual modalities alongside the fused model and keep the comparison consistent across folds. The project used five-fold cross-validation and early stopping. These checks make it easier to distinguish a useful additional signal from a change in the training setup.' },
    ],
  },
]
