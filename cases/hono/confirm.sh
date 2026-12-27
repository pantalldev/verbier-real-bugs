#!/bin/bash
# Triggers the reported bug directly. Separate from Verbier's test. Usage: confirm.sh <address>
curl -s "$1/" | grep -oE -- "--columns:[0-9a-z]+|line-clamp:[0-9a-z]+" | sort -u | xargs
