# 🌿 Medicinal Plant Detection & RAG Assistant

A full-stack application that combines **deep learning-based plant detection** with a **Retrieval-Augmented Generation (RAG) chatbot** to identify medicinal plants from images and provide detailed information about their medicinal properties, usage, and precautions.

---

## 🛠️ Tech Stack

| Layer        | Technology                                          |
| ------------ | --------------------------------------------------- |
| **Frontend** | React, Tailwind CSS, Vite                           |
| **Backend**  | FastAPI, Python, SQLAlchemy, Alembic                |
| **ML**       | PyTorch (MobileNetV3-Small), torchvision, Pillow    |
| **RAG**      | FAISS, sentence-transformers, Ollama (`qwen2.5:3b`) |
| **Database** | SQLite                                              |

---

## 📊 Model Results

Measured by `ml/train.py` and saved in `backend/data/training_metrics_report.json` (MobileNetV3-Small, 78 plant classes, 6,884 images split 4,784 train / 999 validation / 1,101 test):

| Metric | Value |
|---|---|
| Test accuracy | **86.7%** (0.8674) |
| Test accuracy with backgrounds swapped | **78.9%** (0.7893) |
| Macro precision / recall / F1 | 88.8% / 86.7% / 87.1% |
| Average inference time | 9.09 ms per image |

How to read these numbers:

- "Backgrounds swapped" means the same test photos re-scored after `ml/augment.py` replaces each photo's background with one drawn from the training images. The training code notes that the raw photos have a strong per-class background bias, so this checks whether the model relies on backgrounds. It is a synthetic robustness check, not a test on new real-world photos.
- These are single-run figures from one random split of one dataset. The repository does not check whether near-duplicate photos appear in both train and test, so real-world accuracy may be lower.
- The model weights and image dataset are not included in the repository (`data/` is git-ignored), so these numbers cannot be reproduced without supplying the dataset and re-running training.

---

## ⚠️ Medical Disclaimer

This project is an educational and engineering demonstration. Plant identification from a photo can be wrong, and the information in the assistant's answers (uses, preparation, precautions) is **not medical advice**. Do not use it to decide whether a plant is safe to eat or use, or to diagnose or treat any condition. Consult a qualified healthcare professional or botanist.

---

## 🚀 Getting Started

### Prerequisites

- **Python**: 3.11+
- **Node.js**: 18+ & npm
- **[Ollama](https://ollama.com)** (for local RAG inference)

---

### Step 1: Installation & Setup

```bash
# Clone the repository
git clone https://github.com/praneeth-hari/Medicinal-Plant-Detection.git
cd Medicinal-Plant-Detection
```

#### Windows (PowerShell)
```powershell
# 1. Create and activate Python virtual environment
python -m venv .venv
.\.venv\Scripts\Activate.ps1

# 2. Install backend & ML dependencies
pip install -r backend/requirements.txt
pip install -r ml/requirements.txt

# 3. Install frontend dependencies
cd frontend
npm install
cd ..
```

#### Linux / macOS / Makefile
```bash
make install
```

---

### Step 2: Environment Variables

Verify or copy the environment configuration files:

```bash
# Backend configuration
cp backend/.env.example backend/.env

# Frontend configuration
cp frontend/.env.example frontend/.env
```

---

### Step 3: Run the Application

#### 1. Start Ollama *(for RAG Chatbot)*
In a terminal, ensure Ollama is running and has the model pulled:
```bash
# Start Ollama service (if not already running in background)
ollama serve

# Pull the required LLM model (one-time setup)
ollama pull qwen2.5:3b
```

#### 2. Start Backend API Server (FastAPI)
Open a terminal in the project root:
- **Windows (PowerShell):**
  ```powershell
  cd backend
  ..\.venv\Scripts\uvicorn main:app --reload --host 127.0.0.1 --port 8000
  ```
- **Linux / macOS:**
  ```bash
  cd backend
  uvicorn main:app --reload --host 127.0.0.1 --port 8000
  ```
- **Or using Make:** `make dev-backend`

> 🔗 **Backend API:** [http://127.0.0.1:8000](http://127.0.0.1:8000)  
> 📖 **Interactive API Docs (Swagger UI):** [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs)

#### 3. Start Frontend UI (React + Vite)
Open a **separate** terminal window in the project root:
```bash
cd frontend
npm run dev
```
- **Or using Make:** `make dev-frontend`

> 🌐 **Frontend Web App:** [http://localhost:5173](http://localhost:5173)

---

### 🌐 Ports & Services Summary

| Service | Address | Description |
| :--- | :--- | :--- |
| **Frontend UI** | [http://localhost:5173](http://localhost:5173) | React web application |
| **Backend API** | [http://127.0.0.1:8000](http://127.0.0.1:8000) | FastAPI REST service |
| **API Documentation** | [http://127.0.0.1:8000/docs](http://127.0.0.1:8000/docs) | Interactive Swagger UI for testing endpoints |
| **Ollama Service** | `http://localhost:11434` | Local LLM engine (`qwen2.5:3b`) |

---

## 📁 Project Structure

```
Medicinal-Plant-Detection/
├── backend/               # FastAPI backend (run from this folder)
│   ├── main.py            # App entry point
│   ├── api/               # Routes (v1/endpoints) and dependencies
│   ├── services/          # Business logic (chat, detection, plants, ServiceNow)
│   ├── repositories/      # Database access layer
│   ├── models/            # SQLAlchemy ORM models
│   ├── schemas/           # Pydantic schemas (incl. evidence-based plant model + validator)
│   ├── rag/               # Embeddings, FAISS vector store, retriever, Ollama generator
│   ├── scripts/           # Seeding and index-building scripts
│   ├── migrations/        # Alembic migrations
│   └── data/              # Model weights, FAISS index, uploads (git-ignored)
├── frontend/              # React + Vite frontend
│   └── src/               # pages, components, api, context, hooks, utils
├── ml/                    # train.py, predict.py, prepare_dataset.py, model.py
├── data/                  # Image dataset splits (raw/train/val/test, git-ignored)
├── tests/                 # pytest suites
├── docs/                  # Project documentation
└── Makefile               # Dev convenience targets
```

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

<!-- TODO: Add CONTRIBUTING.md with detailed guidelines -->

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

