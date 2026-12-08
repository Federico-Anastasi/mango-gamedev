"""That the chair's design holds together: python -m unittest discover -s design -t . (from the folder that holds design/)."""
import unittest

from . import plan


class ChairHoldsTogether(unittest.TestCase):
    def test_a_person_can_sit(self):
        self.assertTrue(0.40 <= plan.seat_top() <= 0.50, plan.seat_top())

    def test_it_slides_under_a_table(self):
        table = plan.DESIGN["table"]
        self.assertLess(plan.seat_top() + table["knee_room"], table["underside"])

    def test_it_stands(self):
        xs = [x for x, _ in plan.leg_feet()]
        zs = [z for _, z in plan.leg_feet()]
        self.assertGreater(max(xs) - min(xs), plan.DESIGN["seat"]["width"] * 0.8)
        self.assertGreater(max(zs) - min(zs), plan.DESIGN["seat"]["depth"] * 0.8)

    def test_every_arbitrary_number_exists(self):
        for path in plan.DESIGN["arbitrary"]:
            node = plan.DESIGN
            for key in path.split("."):
                node = node[key]


if __name__ == "__main__":
    unittest.main()
