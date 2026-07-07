# Anua Serum Node-Based AI Workflow

This project demonstrates a node-based AI creative workflow for generating a skincare UGC-style ad concept from a single product reference image.

The workflow shows how an original product image can be transformed into multiple campaign assets through structured prompt nodes, generated visual outputs, motion planning, and a final ad frame.

![Anua Serum Node Workflow](./anua_serum_node_workflow_v2.png)
![Uploading anua_serum_node_workflow_v2.png…]()

## Workflow Overview

The pipeline follows this structure:

```text
Product Reference → Text Prompts → Assistant Prompt Refinement → Image Generation → Video Flow → Final Output
```

## Main Steps

### 1. Product Reference

The workflow begins with the Anua Niacinamide 10% + TXA 4% serum product image. This image acts as the main visual reference for maintaining product consistency across all generated scenes.

### 2. Text Prompt Nodes

Separate prompt nodes define different creative directions, such as:

- calm skincare routine setting
- handheld UGC moment
- natural daylight beauty content
- premium skincare campaign mood

These text nodes help guide the visual style before image generation begins.

### 3. Assistant Prompt Refinement

The assistant node combines the creative direction into a more detailed production-ready prompt. This helps improve the consistency, quality, and visual clarity of the generated images.

### 4. Image Generation Nodes

Multiple image generator nodes create different visual scenes for the campaign:

- hero product shot
- macro serum texture
- bathroom routine setup
- handheld UGC product moment
- final pack shot

Each image output is connected back to the prompt logic, making the creative process easier to understand and explain.

### 5. Video Flow

The generated images are then connected into a video flow plan. The motion sequence is designed to move from:

```text
Hero shot → Macro texture → Routine setup → Handheld UGC → Final pack shot
```

The video direction includes a slow push-in, clean transitions, and a simple caption line:

```text
Glow starts here.
```

### 6. Final Output

The final output card represents the polished ad result, combining the campaign visuals into a clean skincare ad frame.

## Why This Workflow Matters

This node-based structure makes AI-assisted content creation more transparent and reusable. Instead of only showing the final result, the board explains how each creative decision connects to the next step.

It can help with:

- product ad prototyping
- UGC-style campaign planning
- prompt engineering documentation
- client presentations
- AI creative workflow explanation
- repeatable brand content generation

## Tools and Approach

This workflow can be recreated using a combination of:

- AI image generation tools
- prompt engineering
- node-based visual workflow design
- code-based video creation tools such as Remotion
- video generation tools for motion clips

## Project Goal

The goal of this workflow is to show how one product reference can become a complete creative campaign pipeline, from visual planning to final ad output.

