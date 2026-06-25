```
 Youtube Summarizer Bot 🤖
```

![Home / Landing Page](/screens/Home.png)

This Telegram bot designed to simplify the process of extracting YouTube video's contents.
In addition to extracting YouTube URLs, this bot is use s OpenAI Language Model, enabling it to provide real-time summaries of the shared video content. This feature allows users to quickly grasp the essence of the video before deciding to watch it.

### Summary backends

By default the bot summarizes the video's subtitles with OpenAI. You can optionally switch to **TwelveLabs Pegasus**, which watches the video itself (visual + audio) and summarizes from what actually happens on screen — handy for videos with poor, missing, or auto-generated captions.

To enable it, set the following in your `.env`:

```bash
SUMMARY_BACKEND="twelvelabs"
TWELVELABS_API_KEY="your-key"
```

Leave `SUMMARY_BACKEND` unset (or set to anything else) to keep using OpenAI. You can grab a free TwelveLabs API key at [twelvelabs.io](https://twelvelabs.io).

### How to install ?

- In order to use it, you must first acquire an API key from the OpenAI website. [OpenAI API](https://openai.com/)
- Second acquire telegram token from the BOTFATHER. [Telegram token](https://telegram.me/BotFather)
- To run youtube-dl, you should have Python 3.7 or a higher version installed.

```bash
# Clone the repo.
git clone https://github.com/sabber-slt/youtube-summarizer.git;

# Goto the cloned project folder.
cd youtube-summarizer;
```

- Edit the DotEnv file using an editor of your choice and place your keys there.

```bash
# Without Docker
yarn ;

yarn dev
```

# Global Requisites

- node (>= 16)
- python (>= 3.7)
- typescript (>= 3.0.1)
