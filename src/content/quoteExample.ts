import type { TopicCode } from '../types/topic'

export const quoteExample: TopicCode = {
  label: 'cURL · cotação · sem executar pagamento',
  language: 'bash',
  snippet: `curl --request POST \\
  --url https://api.hodle.com.br/api/quote \\
  --header "Authorization: Bearer $HODLE_API_KEY" \\
  --header "Content-Type: application/json" \\
  --data '{
    "inputCurrency": "BRL",
    "inputPaymentMethod": "PIX",
    "outputCurrency": "USDC",
    "outputPaymentMethod": "BASE",
    "inputAmount": "100.00"
  }'`,
}
