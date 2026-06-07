$colors = @("#0F766E", "#14B8A6", "#22C55E", "#3B82F6", "#8B5CF6", "#EC4899", "#F59E0B", "#EF4444")

for ($i=1; $i -le 6; $i++) {
    for ($j=1; $j -le 3; $j++) {
        $color1 = $colors[(Get-Random -Maximum $colors.Length)]
        $color2 = $colors[(Get-Random -Maximum $colors.Length)]
        
        $svgContent = @"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" width="100%" height="100%">
    <defs>
        <linearGradient id="grad$i$j" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:$color1;stop-opacity:0.2" />
            <stop offset="100%" style="stop-color:$color2;stop-opacity:0.8" />
        </linearGradient>
        <filter id="shadow$i$j" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="0" dy="10" stdDeviation="15" flood-color="$color1" flood-opacity="0.2"/>
        </filter>
    </defs>
    <rect width="400" height="300" fill="#FAFAF8" rx="16" />
    
    <!-- Abstract Data Representation -->
    <path d="M50 250 L100 150 L150 200 L250 80 L350 180" fill="none" stroke="url(#grad$i$j)" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" filter="url(#shadow$i$j)"/>
    <circle cx="100" cy="150" r="8" fill="$color1" />
    <circle cx="150" cy="200" r="8" fill="$color2" />
    <circle cx="250" cy="80" r="8" fill="$color1" />
    <circle cx="350" cy="180" r="8" fill="$color2" />
    
    <!-- Some UI Elements -->
    <rect x="50" y="40" width="120" height="12" rx="6" fill="$color1" opacity="0.3" />
    <rect x="50" y="60" width="80" height="8" rx="4" fill="$color2" opacity="0.3" />
    
    <!-- Floating Cards -->
    <rect x="220" y="120" width="60" height="40" rx="8" fill="#ffffff" filter="url(#shadow$i$j)" />
    <rect x="230" y="130" width="40" height="4" rx="2" fill="$color1" opacity="0.5" />
    <rect x="230" y="140" width="20" height="4" rx="2" fill="$color2" opacity="0.5" />
</svg>
"@
        $filename = "assets/milestone" + $i + "_img" + $j + ".svg"
        Out-File -FilePath $filename -InputObject $svgContent -Encoding UTF8
    }
}
