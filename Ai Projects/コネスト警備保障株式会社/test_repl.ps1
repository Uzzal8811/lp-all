$content = Get-Content 'index.html' -Raw -Encoding UTF8
$content = [regex]::Replace($content, 'ÅB(?![\s\r\n]*(?:<br|</p>|</span>|</div>))', 'ÅB<br>')
Set-Content 'index.html' $content -Encoding UTF8
