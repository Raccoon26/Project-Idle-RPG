#requires -Version 7.0
using namespace System.Globalization
using namespace System.Numerics
using namespace System.Security.Cryptography
using namespace System.Text

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'
$culture = [CultureInfo]::InvariantCulture
$basis = [BigInteger]10000

function Get-CaseResult($Case) {
    $a = [BigInteger]::Parse($Case.a, $culture)
    $b = [BigInteger]::Parse($Case.b, $culture)
    $c = if ($Case.c) { [BigInteger]::Parse($Case.c, $culture) } else { [BigInteger]::Zero }
    $d = if ($Case.d) { [BigInteger]::Parse($Case.d, $culture) } else { [BigInteger]::Zero }

    switch ($Case.operation) {
        'damage' {
            $scaled = $a * ($basis + $b) * $c * $d
            return [BigInteger]::Max(0, [BigInteger]::Divide($scaled, [BigInteger]::Pow($basis, 3)))
        }
        'interval' {
            $denominator = $b * $c
            return [BigInteger]::Max(1, [BigInteger]::Divide(($a * $basis + $denominator - 1), $denominator))
        }
        'dps' { return [BigInteger]::Divide(($a * 1000), ($b * $c)) }
        'total' { return $a * $b }
        'growth' {
            $steps = [int]$d
            return [BigInteger]::Divide(($a * [BigInteger]::Pow($b, $steps)), [BigInteger]::Pow($c, $steps))
        }
        'add' { return [BigInteger]::Divide(($a * ($basis + $b + $c)), $basis) }
        'multiply' { return [BigInteger]::Divide(($a * $b * $c), ($basis * $basis)) }
        'floatDelta' {
            $left = [double]::Parse($Case.a, $culture)
            $right = [double]::Parse($Case.b, $culture)
            return $left - $right
        }
        'integerDelta' { return $a - $b }
        'ticks' { return [BigInteger]::Divide($a, $b) }
        'healCap' {
            $cap = $c + [BigInteger]::Divide(($c * $d), $basis)
            return [BigInteger]::Min(($a + $b), $cap)
        }
        'guard' { return [BigInteger]::Max(0, ($a - $b)) }
        default { throw "Unknown operation: $($Case.operation)" }
    }
}

$lines = foreach ($row in (Import-Csv -LiteralPath (Join-Path $PSScriptRoot 'cases.csv'))) {
    $first = (Get-CaseResult $row).ToString($culture)
    $second = (Get-CaseResult $row).ToString($culture)
    if ($first -cne $row.expected -or $second -cne $first) {
        throw "$($row.id): expected $($row.expected), got $first and $second"
    }
    "$($row.id),$first"
}

$observations = foreach ($row in (Import-Csv -LiteralPath (Join-Path $PSScriptRoot 'observations.csv'))) {
    $predicted = [decimal]::Parse($row.base_kei, $culture) *
        [decimal]::Parse($row.proc_multiplier, $culture) *
        [decimal]::Parse($row.crit_multiplier, $culture) / [decimal]10000
    $reported = [decimal]::Parse($row.reported_gai, $culture)
    $delta = [Math]::Abs($reported - $predicted)
    if ($predicted -ne [decimal]::Parse($row.expected_gai, $culture) -or
        $delta -ne [decimal]::Parse($row.expected_abs_delta, $culture)) {
        throw "$($row.id): unexpected public observation conversion"
    }
    "$($row.id),$($predicted.ToString('G29', $culture)),$($delta.ToString('G29', $culture))"
}

$payload = [Encoding]::UTF8.GetBytes(((@($lines) + @($observations)) -join "`n") + "`n")
$hash = [Convert]::ToHexString([SHA256]::HashData($payload)).ToLowerInvariant()
[pscustomobject]@{
    SyntheticCases = $lines.Count
    PublicConversions = $observations.Count
    OutputSha256 = $hash
}
