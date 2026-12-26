#!/usr/bin/env node

import { runTemplateCli } from "bingo";

import template from "@/template";

process.exitCode = await runTemplateCli(template);
