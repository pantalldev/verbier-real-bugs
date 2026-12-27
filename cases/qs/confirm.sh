#!/bin/bash
# Triggers the reported bug directly. Separate from Verbier's test. Usage: confirm.sh <address>
curl -s -g "$1/costs?groupBy=service&filters[customtags:Env:%20Prod&startDate=2025-02-01"
