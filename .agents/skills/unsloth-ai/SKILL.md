---
name: unsloth-ai
description: >-
  Use this skill when developing, configuring, or integrating Unsloth AI LLM fine-tuning pipelines,
  optimizing model memory/compute, formatting datasets, or integrating Unsloth into web apps and backends.
---

# Unsloth AI Engineering & Integration Skill

This skill encompasses deep knowledge of [Unsloth AI](https://github.com/unslothai/unsloth), the state-of-the-art framework for fast, memory-efficient Large Language Model fine-tuning (supporting Llama 3.x, Gemma 2, Mistral, DeepSeek, Qwen 2.5, Phi-4).

---

## 1. Unsloth Core Architecture & Advantages

* **Speed**: 2x–5x faster training compared to standard Hugging Face + PEFT implementations.
* **Memory Reduction**: 70%–80% VRAM savings via custom hand-written Triton kernels and manual backpropagation (no PyTorch autograd overhead on attention matrices).
* **Zero Accuracy Loss**: Exact mathematical equivalence to full precision backprop (no approximation degradation).
* **Quantization**: Native 4-bit (QLoRA) and 16-bit (LoRA) support loaded seamlessly via `bitsandbytes`.

---

## 2. Standard Fine-Tuning Pipeline

### Step 1: Model & Tokenizer Initialization
```python
from unsloth import FastLanguageModel
import torch

max_seq_length = 2048
dtype = None # Auto detect: Float16 or Bfloat16
load_in_4bit = True # 4bit QLoRA for 4x memory savings

model, tokenizer = FastLanguageModel.from_pretrained(
    model_name="unsloth/Meta-Llama-3.1-8B-bnb-4bit",
    max_seq_length=max_seq_length,
    dtype=dtype,
    load_in_4bit=load_in_4bit,
)
```

### Step 2: PEFT (LoRA) Setup
```python
model = FastLanguageModel.get_peft_model(
    model,
    r=16, # Recommended 8, 16, 32, 64
    target_modules=["q_proj", "k_proj", "v_proj", "o_proj",
                    "gate_proj", "up_proj", "down_proj"],
    lora_alpha=16,
    lora_dropout=0, # Must be 0 for Unsloth optimized speed
    bias="none",
    use_gradient_checkpointing="unsloth", # Crucial for 70%+ VRAM savings
    random_state=3407,
    use_rslora=False,
    loftq_config=None,
)
```

### Step 3: Dataset Formatting (Alpaca or ChatML/ShareGPT)
```python
alpaca_prompt = """Below is an instruction that describes a task, paired with an input that provides further context. Write a response that appropriately completes the request.

### Instruction:
{}

### Input:
{}

### Response:
{}"""

def formatting_prompts_func(examples):
    instructions = examples["instruction"]
    inputs = examples["input"]
    outputs = examples["output"]
    texts = []
    for instruction, input_text, output in zip(instructions, inputs, outputs):
        text = alpaca_prompt.format(instruction, input_text, output) + tokenizer.eos_token
        texts.append(text)
    return {"text": texts}
```

### Step 4: Trainer Configuration (TRL SFTTrainer)
```python
from trl import SFTTrainer
from transformers import TrainingArguments
from unsloth import is_bfloat16_supported

trainer = SFTTrainer(
    model=model,
    tokenizer=tokenizer,
    train_dataset=dataset,
    dataset_text_field="text",
    max_seq_length=max_seq_length,
    dataset_num_proc=2,
    packing=False, # True can speed up short sequences
    args=TrainingArguments(
        per_device_train_batch_size=2,
        gradient_accumulation_steps=4,
        warmup_steps=5,
        max_steps=60,
        learning_rate=2e-4,
        fp16=not is_bfloat16_supported(),
        bf16=is_bfloat16_supported(),
        logging_steps=1,
        optim="adamw_8bit",
        weight_decay=0.01,
        lr_scheduler_type="linear",
        seed=3407,
        output_dir="outputs",
    ),
)
trainer_stats = trainer.train()
```

---

## 3. Fast Inference & Multi-Format Model Export

### Native Fast Inference
```python
FastLanguageModel.for_inference(model) # Enables 2x faster native inference
inputs = tokenizer([alpaca_prompt.format("Explain quantum entanglement", "", "")], return_tensors="pt").to("cuda")
outputs = model.generate(**inputs, max_new_tokens=128, use_cache=True)
print(tokenizer.batch_decode(outputs))
```

### Model Export Options
1. **HuggingFace 16-bit / 8-bit / 4-bit**:
   ```python
   model.save_pretrained_merged("finetuned_model", tokenizer, save_method="merged_16bit")
   ```
2. **GGUF (for Ollama, llama.cpp)**:
   ```python
   # Quantized directly to Q4_K_M or Q8_0
   model.save_pretrained_gguf("model_gguf", tokenizer, quantization_method="q4_k_m")
   ```
3. **vLLM Deployment**: Merged 16-bit model can be served directly via `vllm.entrypoints.openai.api_server`.

---

## 4. Web Application & Backend Integration Patterns

When integrating Unsloth into a web service:
* **Asynchronous Training Queue**: Run training runs as detached background worker processes (Celery / Redis Queue / FastAPI BackgroundTasks), communicating progress over WebSockets.
* **Streamed Metrics**: Stream step loss, learning rate, GPU memory utilization, and sample completions directly to the frontend dashboard.
* **Interactive Playground**: Expose an inference endpoint connected to the exported GGUF (via Ollama or llama-cpp-python) or vLLM server with token-streaming responses via Server-Sent Events (SSE).
