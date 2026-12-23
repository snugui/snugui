"use client"

import { Sparkline } from "@/components/snug/sparkline"

export default function Example() {
  return (
    <table className="text-sm">
      <tbody>
        <tr>
          <td className="py-1.5 pe-6 font-medium">/pricing</td>
          <td className="pe-6">
            <Sparkline
              label="Up from 12 to 40"
              tone="good"
              values={[12, 14, 13, 19, 24, 22, 31, 40]}
            />
          </td>
          <td className="text-end tabular-nums">128</td>
        </tr>
        <tr>
          <td className="py-1.5 pe-6 font-medium">/docs</td>
          <td className="pe-6">
            <Sparkline
              label="About the same"
              values={[20, 24, 19, 22, 21, 25, 22, 23]}
            />
          </td>
          <td className="text-end tabular-nums">96</td>
        </tr>
        <tr>
          <td className="py-1.5 pe-6 font-medium">/blog</td>
          <td className="pe-6">
            <Sparkline
              label="Down from 18 to 4"
              tone="bad"
              values={[18, 16, 17, 12, 9, 10, 6, 4]}
            />
          </td>
          <td className="text-end tabular-nums">31</td>
        </tr>
      </tbody>
    </table>
  )
}
