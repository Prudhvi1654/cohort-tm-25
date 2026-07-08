import os
from datasets import load_dataset
from transformers import (
    AutoTokenizer,
    AutoModelForCausalLM,
    TrainingArguments,
    Trainer,
    DataCollatorForLanguageModeling
)
from peft import (
    LoraConfig,
    get_peft_model,
    TaskType
)

# -------------------------------
# Model Name
# -------------------------------
MODEL_NAME = "Qwen/Qwen2.5-3B-Instruct"

# -------------------------------
# Load Tokenizer
# -------------------------------
print("Loading tokenizer...")
tokenizer = AutoTokenizer.from_pretrained(MODEL_NAME)

if tokenizer.pad_token is None:
    tokenizer.pad_token = tokenizer.eos_token

# -------------------------------
# Load Model
# -------------------------------
print("Loading model...")
model = AutoModelForCausalLM.from_pretrained(MODEL_NAME)

# -------------------------------
# Apply LoRA
# -------------------------------
print("Applying LoRA...")

lora_config = LoraConfig(
    task_type=TaskType.CAUSAL_LM,
    r=8,
    lora_alpha=16,
    lora_dropout=0.05,
    bias="none",
    target_modules=[
        "q_proj",
        "k_proj",
        "v_proj",
        "o_proj"
    ]
)

model = get_peft_model(model, lora_config)

# -------------------------------
# Load JSON Dataset
# -------------------------------
print("Loading dataset...")

dataset = load_dataset(
    "json",
    data_files="../dataset/news_train.json"
)

train_dataset = dataset["train"]

# -------------------------------
# Tokenization
# -------------------------------
def tokenize(example):

    prompt = f"""
Instruction:
{example["instruction"]}

Article:
{example["input"]}

Summary:
{example["output"]}
"""

    return tokenizer(
        prompt,
        truncation=True,
        max_length=512,
        padding="max_length"
    )

tokenized_dataset = train_dataset.map(tokenize)

# -------------------------------
# Training Arguments
# -------------------------------
training_args = TrainingArguments(

    output_dir="outputs",

    per_device_train_batch_size=1,

    num_train_epochs=3,

    learning_rate=2e-4,

    logging_steps=20,

    save_strategy="epoch",

    fp16=False,

    report_to="none"
)

# -------------------------------
# Trainer
# -------------------------------
trainer = Trainer(

    model=model,

    args=training_args,

    train_dataset=tokenized_dataset,

    data_collator=DataCollatorForLanguageModeling(
        tokenizer,
        mlm=False
    )

)

# -------------------------------
# Train
# -------------------------------
print("Starting LoRA Training...")

trainer.train()

# -------------------------------
# Save Adapter
# -------------------------------
print("Saving LoRA adapter...")

model.save_pretrained("outputs")

tokenizer.save_pretrained("outputs")

print("Training Complete!")