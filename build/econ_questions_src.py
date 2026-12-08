"""Principles of Microeconomics quiz bank (standard intro-level content).

kind="calc":    the correct option is computed in Python and asserted below.
kind="concept": the answer is set by hand; skim these against your class notes.
Run: python3 econ_questions_src.py  -> verifies, writes ../js/econ-questions.js
The first option listed is always the correct one; the quiz shuffles them on screen.
"""
import json, os

Q = []

def concept(topic, prompt, options, why, hint, code=""):
    Q.append(dict(kind="concept", topic=topic, code=code.strip("\n"), prompt=prompt,
                  options=options, answer=0, why=why, hint=hint))

def calc(topic, prompt, computed, options, why, hint, code=""):
    assert options[0] == computed, f"{prompt!r}: computed {computed!r} but first option is {options[0]!r}"
    assert len(set(options)) == len(options), f"duplicate options in {prompt!r}"
    Q.append(dict(kind="calc", topic=topic, code=code.strip("\n"), prompt=prompt,
                  options=options, answer=0, why=why, hint=hint))

# ---------- Trade-offs and opportunity cost ----------
T = "Opportunity cost"
concept(T, "You can spend 3 hours studying, working a $12/hour shift, or napping. You choose to study. What is your opportunity cost?",
    ["The value of your next-best alternative (the $36 shift or the nap, whichever you'd have picked)", "All $36, the nap, and the studying added together", "Nothing, because studying is free", "Only the money you'd have earned, never non-money things"],
    "Opportunity cost is the value of the next-best alternative you give up, whether or not money is involved.",
    "It's one thing you give up, not everything you gave up.")
concept(T, "You paid a non-refundable $50 for a concert ticket, but you now have a big exam tomorrow. You'd rather study than go. What should the $50 do to your decision?",
    ["Nothing: it's a sunk cost, so ignore it", "Push you to go, since you already paid", "Push you to study, since you lose money otherwise", "Count as the opportunity cost of studying"],
    "A sunk cost can't be recovered no matter what you choose, so it shouldn't affect the decision. Compare only future costs and benefits.",
    "Can you get the $50 back either way?")
concept(T, "A rational decision-maker takes an action when...",
    ["the marginal benefit is greater than the marginal cost", "the total benefit is greater than zero", "the average cost is lowest", "the action is free"],
    "Thinking at the margin: do one more unit of an activity only if its extra benefit beats its extra cost.",
    "Think 'extra', not 'total'.")
concept(T, "On a production possibilities frontier, a point INSIDE the curve means the economy...",
    ["is not using its resources fully or efficiently", "is producing as much as possible", "is producing something impossible", "has no opportunity costs"],
    "Points on the frontier are efficient. Points inside waste resources (like unemployment). Points outside aren't attainable with current resources.",
    "The frontier is the maximum you can produce.")
rate_x_hat = 6 / 3   # X: 6 shirts or 3 hats  -> 2 shirts per hat
rate_y_hat = 4 / 4   # Y: 4 shirts or 4 hats  -> 1 shirt per hat
assert rate_y_hat < rate_x_hat
calc(T, "In one day, Ana can make 6 shirts or 3 hats. Ben can make 4 shirts or 4 hats. Who has the comparative advantage in making hats?",
    "Ben, because a hat costs him 1 shirt and costs Ana 2 shirts",
    ["Ben, because a hat costs him 1 shirt and costs Ana 2 shirts",
     "Ana, because she can make more shirts",
     "Ana, because she has an absolute advantage in everything",
     "Ben, because he makes more hats than Ana in total"],
    "Comparative advantage goes to whoever has the lower opportunity cost. Ana gives up 6/3 = 2 shirts per hat; Ben gives up 4/4 = 1 shirt per hat. Ben also happens to make more hats.",
    "Compute how many shirts each person gives up to make one hat.")

# ---------- Supply and demand ----------
T = "Supply and demand"
concept(T, "The price of coffee rises sharply. What happens to the demand for tea, a substitute?",
    ["Demand for tea shifts right (increases)", "Demand for tea shifts left (decreases)", "Supply of tea shifts right", "Nothing, because tea is a different good"],
    "When a substitute gets more expensive, buyers switch to the other good, so demand for it increases at every price.",
    "If coffee is too expensive, where do coffee drinkers go?")
concept(T, "The price of printers rises. What happens to the demand for printer ink, a complement?",
    ["It shifts left (decreases)", "It shifts right (increases)", "It's a movement along the demand curve", "Supply of ink shifts left"],
    "Complements are bought together. Fewer printers sold means less ink demanded at every price.",
    "Complements are used together, like printers and ink.")
concept(T, "Your income rises, and you buy less instant ramen. For you, ramen is...",
    ["an inferior good", "a normal good", "a complement", "a Giffen good only"],
    "A normal good's demand rises with income. An inferior good's demand falls when income rises.",
    "Which type of good do you buy LESS of when you can afford better?")
concept(T, "Which of these causes a MOVEMENT ALONG the demand curve for pizza rather than a shift?",
    ["A change in the price of pizza", "A change in consumers' incomes", "A change in the price of burgers", "A change in tastes for pizza"],
    "Only a change in the good's own price moves you along the curve. Every other factor shifts the whole curve.",
    "Price of the good itself vs. everything else.")
concept(T, "A new machine lets bakeries produce bread at lower cost. What happens in the bread market?",
    ["Supply shifts right, so the equilibrium price falls and quantity rises", "Supply shifts left, so price rises", "Demand shifts right, so price rises", "Supply shifts right, so price and quantity both fall"],
    "Better technology lowers costs, which shifts supply right. With demand unchanged, price falls and quantity bought rises.",
    "Lower costs let sellers supply more at every price.")
concept(T, "The price of flour (an input) rises. What happens to the supply of bread?",
    ["Supply shifts left (decreases)", "Supply shifts right (increases)", "Quantity supplied rises along the curve", "Demand for bread falls"],
    "Higher input costs make production less profitable, so supply decreases at every price.",
    "Is bread cheaper or more expensive to make now?")
concept(T, "Demand for a good increases AND supply of that good increases. What is certain?",
    ["Equilibrium quantity rises; the effect on price is unclear", "Equilibrium price rises; the effect on quantity is unclear", "Both price and quantity rise", "Both price and quantity fall"],
    "Both shifts push quantity up. Demand up pushes price up while supply up pushes price down, so the price change depends on which shift is bigger.",
    "Sketch it: which direction does each shift push price? Which direction does each push quantity?")
# Qd = 100 - 2P ; Qs = 20 + 2P  ->  P = 20, Q = 60
P_eq = (100 - 20) / 4
Q_eq = 100 - 2 * P_eq
assert (P_eq, Q_eq) == (20, 60)
calc(T, "Demand is Qd = 100 − 2P and supply is Qs = 20 + 2P. What is the equilibrium price and quantity?",
    f"P = ${P_eq:.0f}, Q = {Q_eq:.0f}",
    ["P = $20, Q = 60", "P = $30, Q = 40", "P = $10, Q = 80", "P = $20, Q = 40"],
    "Set Qd = Qs: 100 − 2P = 20 + 2P gives 80 = 4P, so P = 20. Then Q = 100 − 2(20) = 60.",
    "Set the two equations equal, solve for P, then plug P back in.")
# At P = 10: Qd = 80, Qs = 40 -> shortage of 40
qd10, qs10 = 100 - 2 * 10, 20 + 2 * 10
assert (qd10, qs10) == (80, 40)
calc(T, "Using Qd = 100 − 2P and Qs = 20 + 2P, the price is stuck at $10. What happens?",
    f"A shortage of {qd10 - qs10} units",
    ["A shortage of 40 units", "A surplus of 40 units", "A shortage of 20 units", "The market is in equilibrium"],
    "At P = 10, buyers want 100 − 20 = 80 units but sellers offer only 20 + 20 = 40. Demand exceeds supply by 40.",
    "Plug P = 10 into both equations and compare.")

# ---------- Elasticity ----------
T = "Elasticity"
# midpoint method: P 9 -> 11, Q 120 -> 80
pct_p = (11 - 9) / ((11 + 9) / 2)
pct_q = (120 - 80) / ((120 + 80) / 2)
ed = pct_q / pct_p
assert abs(ed - 2.0) < 1e-9
calc(T, "Price rises from $9 to $11 and quantity demanded falls from 120 to 80. Using the midpoint method, what is the price elasticity of demand (absolute value)?",
    "2.0 (elastic)",
    ["2.0 (elastic)", "0.5 (inelastic)", "1.0 (unit elastic)", "4.0 (elastic)"],
    "%ΔP = 2 / 10 = 20%. %ΔQ = 40 / 100 = 40%. Elasticity = 40% / 20% = 2.0, which is greater than 1, so demand is elastic.",
    "Use the average of the old and new values as the base for each percent change.",
    code="Price:    $9  ->  $11\nQuantity: 120 ->  80")
concept(T, "Demand for a product is elastic. If the seller raises the price, total revenue will...",
    ["fall", "rise", "stay the same", "be impossible to predict"],
    "Elastic demand means quantity falls by a bigger percentage than price rises, so price × quantity goes down.",
    "Does quantity react more or less than price changed?")
concept(T, "Demand for a product is inelastic. If the seller raises the price, total revenue will...",
    ["rise", "fall", "stay the same", "fall to zero"],
    "With inelastic demand, quantity falls by a smaller percentage than price rises, so total revenue goes up.",
    "Buyers barely change how much they buy.")
concept(T, "Which good most likely has the MOST inelastic demand?",
    ["Prescription insulin for a diabetic", "A specific brand of cereal", "Restaurant meals", "Concert tickets"],
    "Necessities with few close substitutes have inelastic demand. Luxuries and goods with many substitutes are elastic.",
    "Which one can't you easily replace or skip?")
concept(T, "A positive cross-price elasticity between two goods means they are...",
    ["substitutes", "complements", "inferior goods", "perfectly inelastic"],
    "If a higher price of good A raises the quantity demanded of good B, buyers are switching, so they are substitutes.",
    "If A gets pricier and you buy more B, what is B to A?")
concept(T, "Demand for gasoline is generally more elastic...",
    ["over a long time horizon than a short one", "over a short time horizon than a long one", "when gas is a necessity", "when there are no substitutes"],
    "Given more time, people can buy fuel-efficient cars, move closer to work, or switch to transit, so demand becomes more elastic.",
    "How much can you change your habits in a week versus a few years?")
calc(T, "A food truck sells 200 sandwiches a day at $5 each. What is its total revenue?",
    f"${5 * 200}",
    ["$1000", "$40", "$205", "$100"],
    "Total revenue = price × quantity sold = $5 × 200 = $1000.",
    "Revenue is price times quantity.")

# ---------- Costs and production ----------
T = "Costs and profit"
rev, explicit, implicit = 100_000, 60_000, 30_000
acct, econ = rev - explicit, rev - explicit - implicit
assert (acct, econ) == (40_000, 10_000)
calc(T, "Your small business earns $100,000 in revenue. Explicit costs are $60,000. You gave up a $30,000 salary to run it. What is your economic profit?",
    f"${econ}",
    ["$10000", "$40000", "$70000", "$30000"],
    "Economic profit subtracts both explicit and implicit costs: 100,000 − 60,000 − 30,000 = $10,000. Accounting profit ignores the implicit cost ($40,000).",
    "Economic profit counts the salary you gave up as a cost.")
mc = 215 - 200
assert mc == 15
calc(T, "Total cost of making 10 units is $200. Total cost of making 11 units is $215. What is the marginal cost of the 11th unit?",
    f"${mc}",
    ["$15", "$19.55", "$20", "$200"],
    "Marginal cost is the extra cost of one more unit: 215 − 200 = $15.",
    "Subtract one total cost from the other.")
atc = 500 / 25
assert atc == 20
calc(T, "Total cost is $500 at an output of 25 units. What is the average total cost?",
    f"${atc:.0f}",
    ["$20", "$25", "$500", "$475"],
    "Average total cost = total cost ÷ quantity = 500 ÷ 25 = $20.",
    "Divide total cost by units.")
concept(T, "Which of these is a FIXED cost for a pizza shop in the short run?",
    ["Monthly rent on the building", "Cheese", "Hourly wages for extra delivery drivers", "Cooking gas used per pizza"],
    "Fixed costs don't change with the quantity produced. Ingredients, fuel, and extra hourly labor are variable.",
    "Which cost stays the same even if they sell zero pizzas?")
concept(T, "When marginal cost is BELOW average total cost, average total cost is...",
    ["falling", "rising", "constant", "at its maximum"],
    "If the extra unit costs less than the current average, it pulls the average down. MC crosses ATC at the minimum of ATC.",
    "Think of your GPA: a score below your average pulls it down.")
concept(T, "Diminishing marginal product means that as a firm adds more of a variable input (like workers) to a fixed input (like one kitchen)...",
    ["each additional worker adds less output than the one before", "total output eventually falls to zero", "average cost always falls", "workers become more skilled"],
    "Crowding the fixed input means each extra worker adds a smaller increase in output, which is why marginal cost rises.",
    "Picture a tiny kitchen with more and more cooks.")
concept(T, "In the short run, a competitive firm should shut down if the price is below...",
    ["average variable cost", "average total cost", "marginal revenue", "average fixed cost"],
    "If P < AVC, revenue doesn't even cover variable costs, so producing loses more than shutting down. Fixed costs are owed either way.",
    "Compare revenue to the costs you can avoid by shutting down.")
concept(T, "A profit-maximizing firm chooses the quantity where...",
    ["marginal revenue equals marginal cost", "total revenue is highest", "average cost is lowest", "price equals zero"],
    "Keep producing while each extra unit adds more revenue than cost. Stop where MR = MC.",
    "Extra revenue versus extra cost.")

# ---------- Market structures ----------
T = "Market structures"
concept(T, "Which describes a perfectly competitive market?",
    ["Many sellers of identical products, with free entry and exit", "One seller with no close substitutes", "A few large firms that react to each other", "Many sellers of differentiated products"],
    "Perfect competition: many small firms, identical goods, firms are price takers, and no barriers to entry.",
    "Think of farmers selling the same wheat.")
concept(T, "A monopoly maximizes profit by choosing the quantity where MR = MC and then charging...",
    ["a price above marginal cost, read off the demand curve", "a price equal to marginal cost", "the lowest possible price", "a price equal to marginal revenue"],
    "A monopolist faces the downward-sloping market demand curve, so after picking Q it charges the (higher) price buyers will pay for that Q. This makes P > MC.",
    "Find Q using MR = MC, then ask what buyers will pay for that Q.")
concept(T, "For a monopolist, marginal revenue is...",
    ["less than the price", "equal to the price", "greater than the price", "always zero"],
    "To sell one more unit the monopolist must cut the price on all units, so the extra revenue is less than the price.",
    "Selling more means lowering the price for everyone.")
concept(T, "Restaurants in a college town each offer different menus and atmospheres, and new ones can open freely. This is...",
    ["monopolistic competition", "perfect competition", "monopoly", "oligopoly"],
    "Many firms, differentiated products, and free entry define monopolistic competition.",
    "Many firms, but their products aren't identical.")
concept(T, "The market for cell phone service in the U.S. is dominated by a few large carriers that watch each other's prices. This is...",
    ["an oligopoly", "perfect competition", "a monopoly", "monopolistic competition"],
    "Oligopoly: a few firms, so each firm's decisions depend on what rivals do.",
    "How many big firms are there?")
concept(T, "In the long run in a perfectly competitive market, firms earn...",
    ["zero economic profit", "large positive economic profit", "permanent economic losses", "profit equal to a monopolist's"],
    "Positive profits attract entry (pushing price down) and losses cause exit (pushing price up), until economic profit is zero.",
    "What happens when new firms see profits and enter?")
concept(T, "In the prisoner's dilemma, a dominant strategy is one that...",
    ["is best for a player no matter what the other player does", "gives both players the highest payoff", "is chosen only when players can talk", "never loses against any strategy"],
    "A dominant strategy beats every alternative regardless of the rival's choice. In the classic dilemma both players use it and end up worse off than if they had cooperated.",
    "Best response to every possible move by the other player.")
concept(T, "Which is a common barrier to entry that can create a monopoly?",
    ["A patent or exclusive control of a key resource", "Many identical sellers", "Free exit from the market", "Low startup costs"],
    "Patents, government licenses, control of a key resource, and large economies of scale all keep competitors out.",
    "What stops other firms from entering?")

# ---------- Efficiency, taxes and price controls ----------
T = "Welfare and policy"
cs = 40 - 25
assert cs == 15
calc(T, "You are willing to pay up to $40 for a jacket and you buy it for $25. What is your consumer surplus?",
    f"${cs}",
    ["$15", "$25", "$40", "$65"],
    "Consumer surplus = willingness to pay − price paid = 40 − 25 = $15.",
    "Subtract what you paid from the most you'd pay.")
ps = 25 - 18
assert ps == 7
calc(T, "A seller's cost to make a jacket is $18, and she sells it for $25. What is her producer surplus?",
    f"${ps}",
    ["$7", "$18", "$25", "$43"],
    "Producer surplus = price received − cost = 25 − 18 = $7.",
    "Price minus cost.")
concept(T, "A price ceiling set BELOW the equilibrium price (like rent control) causes...",
    ["a shortage", "a surplus", "no change", "a rise in quality"],
    "A binding ceiling holds the price below equilibrium, so quantity demanded exceeds quantity supplied.",
    "Is the capped price high or low compared to the equilibrium?")
concept(T, "A price floor set ABOVE the equilibrium price (like a minimum wage above the market wage) causes...",
    ["a surplus (for labor, unemployment)", "a shortage", "no change", "lower prices"],
    "A binding floor keeps the price high, so sellers want to sell more than buyers want to buy.",
    "Is the price held above or below where the market would settle?")
concept(T, "A price ceiling set ABOVE the equilibrium price...",
    ["has no effect (it is not binding)", "causes a shortage", "causes a surplus", "lowers the price"],
    "The market price is already below the ceiling, so the ceiling never actually constrains anything.",
    "Does the market price ever reach the cap?")
concept(T, "Deadweight loss from a tax is...",
    ["the drop in total surplus because mutually beneficial trades no longer happen", "the tax revenue collected by the government", "the price increase paid by consumers", "the profit lost by sellers"],
    "A tax shrinks the quantity traded. The trades that disappear would have benefited both sides, and that lost surplus is the deadweight loss.",
    "Which trades are lost?")
concept(T, "A tax is placed on a good. Who bears more of the burden?",
    ["The side of the market (buyers or sellers) that is less elastic", "The side that is more elastic", "Always the seller, since they pay the government", "Always the buyer"],
    "The side with fewer alternatives can't easily avoid the tax, so it bears more of the burden, no matter who legally sends the payment.",
    "Who can walk away more easily?")
concept(T, "At the market equilibrium in a competitive market, total surplus is...",
    ["maximized", "zero", "minimized", "equal to tax revenue"],
    "Equilibrium includes every trade where buyer value exceeds seller cost, so total surplus (consumer plus producer) is as large as possible.",
    "Every beneficial trade happens, and no harmful one does.")
tax_rev = 2 * 40
assert tax_rev == 80
calc(T, "A $2 per-unit tax is imposed and 40 units are sold after the tax. How much tax revenue does the government collect?",
    f"${tax_rev}",
    ["$80", "$42", "$20", "$2"],
    "Tax revenue = tax per unit × quantity sold = $2 × 40 = $80. Use the quantity sold after the tax.",
    "Revenue is the tax per unit times how many units are sold.")

# ---------- Externalities and public goods ----------
T = "Externalities and public goods"
concept(T, "A factory pollutes a river while producing steel. Left alone, the market will produce...",
    ["more steel than is socially efficient", "less steel than is socially efficient", "exactly the efficient amount", "no steel"],
    "The factory ignores the external cost on others, so private cost is too low and the market overproduces compared to the social optimum.",
    "Who is paying the cost of the pollution?")
concept(T, "A tax equal to the external cost of a negative externality is called...",
    ["a Pigouvian tax", "a price floor", "a lump-sum tax", "a tariff"],
    "A Pigouvian tax forces producers to pay the external cost, moving the market to the efficient quantity.",
    "Named after the economist Arthur Pigou.")
concept(T, "Vaccinations protect the person vaccinated and also others. Because of this positive externality, the market tends to provide...",
    ["too few vaccinations, so subsidies can help", "too many vaccinations, so taxes can help", "exactly the efficient amount", "no vaccinations"],
    "Individuals ignore the benefit to others, so private demand is below social demand. A subsidy can raise the quantity toward the efficient level.",
    "Do individuals count the benefit to strangers?")
concept(T, "A public good is both...",
    ["non-excludable and non-rival", "excludable and rival", "excludable and non-rival", "non-excludable and rival"],
    "Public goods, like national defense, can't keep people from using them and one person's use doesn't reduce another's.",
    "Think of national defense or a lighthouse.")
concept(T, "The free-rider problem occurs when...",
    ["people enjoy a good without paying for it", "firms charge higher prices than their costs", "a good is too expensive to produce", "buyers pay more than their willingness to pay"],
    "If you can't be excluded, you have little reason to pay, so the market underprovides public goods.",
    "Why pay if you'll get it anyway?")
concept(T, "Overfishing in the ocean is an example of...",
    ["the tragedy of the commons (a common resource)", "a public good", "a natural monopoly", "a price ceiling"],
    "Common resources are rival but non-excludable. Everyone has an incentive to use them up because no one bears the full cost.",
    "Free to use, but one person's catch leaves less for others.")
concept(T, "Social cost of production equals...",
    ["private cost plus external cost", "private cost minus external cost", "private cost only", "external cost only"],
    "Social cost includes what the producer pays plus the cost imposed on third parties.",
    "Add the cost the producer pays and the cost it pushes onto others.")
concept(T, "The Coase theorem says that externalities can be solved privately if...",
    ["property rights are clear and transaction costs are low", "the government taxes all pollution", "everyone is altruistic", "there is only one firm"],
    "With clear rights and cheap bargaining, the affected parties can negotiate an efficient outcome without government.",
    "What do people need to bargain successfully?")

# ---------- write ----------
for i, q in enumerate(Q):
    assert 0 <= q["answer"] < len(q["options"])
    assert len(q["options"]) == 4, f"question {i}: {q['prompt'][:50]} has {len(q['options'])} options"

here = os.path.dirname(os.path.abspath(__file__))
out_path = os.path.join(here, "..", "js", "econ-questions.js")
with open(out_path, "w") as f:
    f.write("// Principles of Microeconomics quiz bank. Generated from build/econ_questions_src.py;\n"
            "// every calculation answer was checked by running the numbers in Python.\n"
            "const ECON_QUESTIONS = " + json.dumps(Q, indent=1, ensure_ascii=False) + ";\n")
print(len(Q), "questions;", len({q['topic'] for q in Q}), "topics")
