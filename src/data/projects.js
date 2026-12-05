import career from '../../assets/projects/careerLens.PNG'
import sky from '../../assets/projects/SkySense.png'
import stock from '../../assets/projects/StockWise.png'
import n8n from '../../assets/projects/n8n-automation.png'

const screenshots = {CareerLens:career, SkySense:sky, StockWise:stock, 'n8n Automation':n8n}
export const projects = [
  {
    "name": "CareerLens",
    "summary": "AI résumé analysis and skill matching against job descriptions.",
    "category": "Full Stack Development / Artificial Intelligence",
    "description": "An AI-powered resume analyzer that evaluates resumes against job descriptions using retrieval-augmented generation, semantic embeddings and MongoDB Vector Search to provide skill matching, identify missing skills and generate actionable recommendations.",
    "stack": [
      "React",
      "Vite",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "MongoDB Vector Search",
      "RAG",
      "Embeddings",
      "Groq"
    ],
    "features": [
      "Resume PDF text extraction.",
      "Semantic resume and job-description matching.",
      "Vector-based context retrieval.",
      "AI-generated match analysis.",
      "Missing skill identification.",
      "Personalized recommendations."
    ],
    "github": "https://github.com/SujiGayatri/CareerLens",
    "live": "https://career-lens-snowy.vercel.app/"
  },
  {
    "name": "SkySense",
    "summary": "A weather dashboard with AI recommendations for everyday decisions.",
    "category": "Full Stack Development / AI Integration",
    "description": "A smart weather intelligence dashboard that combines weather data with AI-powered contextual recommendations to help users make informed everyday decisions.",
    "stack": [
      "React",
      "Node.js",
      "Express.js",
      "Open-Meteo APIs",
      "MongoDB Vector Search",
      "RAG",
      "Groq"
    ],
    "features": [
      "Weather forecasting.",
      "Air quality information.",
      "AI-powered weather summaries.",
      "Clothing recommendations.",
      "Travel readiness insights.",
      "Contextual weather-related assistance."
    ],
    "github": "https://github.com/SujiGayatri/SkySense",
    "live": "https://sky-sense-ixes.vercel.app/dashboard"
  },
  {
    "name": "StockWise",
    "summary": "Clothing inventory management with AI outfit recommendations and image matching.",
    "category": "MERN Stack / Computer Vision",
    "description": "An intelligent clothing inventory management application that combines inventory management with AI-assisted outfit recommendations and image-based matching.",
    "stack": [
      "React",
      "Node.js",
      "Express.js",
      "MongoDB",
      "TensorFlow.js",
      "MobileNet",
      "ColorThief",
      "Cloudinary"
    ],
    "features": [
      "Clothing inventory management.",
      "Image-based outfit matching.",
      "Prompt-based outfit recommendations.",
      "Colour extraction.",
      "Occasion-based suggestions.",
      "Dead-stock identification."
    ],
    "github": "https://github.com/SujiGayatri/Stock-Wise",
    "live": "https://stock-wise-lac.vercel.app/"
  },
  {
    "name": "n8n Automation",
    "showImageInDetails": true,
    "summary": "Practical workflows for APIs, webhooks and routine business tasks.",
    "category": "Workflow Automation / API Integration",
    "description": "A collection of practical automation workflows demonstrating API integration, webhook handling and automated business processes using n8n.",
    "stack": [
      "n8n",
      "Webhooks",
      "APIs"
    ],
    "features": [
      "GitHub profile analysis.",
      "Email automation.",
      "Weather-based decision workflows.",
      "Webhook-based lead management.",
      "API integration."
    ],
    "github": "https://github.com/SujiGayatri/n8n-automation",
    "live": null
  }
].map(project => ({...project, image:screenshots[project.name]}))

