# Suraiya Financial Corporation

Website for Suraiya Financial Corporation, Kalyan West.

## Development

Install dependencies with `bun install`, then run `bun run dev`.

Run `bun run build` for a production build and `bunx tsc --noEmit` for TypeScript checks.

## Business information

Business name, address, tagline, phone and service descriptions are maintained in
`src/data/business.ts`. Add the confirmed ten-digit mobile number to the
`phone` field to enable call and WhatsApp links. Contact actions remain hidden
until a number is supplied.
