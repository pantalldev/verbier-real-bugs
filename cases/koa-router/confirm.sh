#!/bin/bash
# Triggers the reported bug directly. Separate from Verbier's test. Usage: confirm.sh <address>
curl -s "$1/users/2764/accounts"
