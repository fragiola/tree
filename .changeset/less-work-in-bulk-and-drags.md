---
"@fragiola/tree": patch
---

Internal, performance only: `item.remove` and `item.move` of many items read every parent before the first change and write each parent once (their time grew with the square of the number of items); a drag asks its models once per drop target, while their state is the same, instead of at every pointer move; a controlled `selectedItemIds` is compared through a `Set`. Results, order and events are unchanged.
