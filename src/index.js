class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

class LinkedList {
    constructor() {
        this.head = null;
    }

    append(data) {
        let newNode = new Node(data);
        if (!this.head) {
            this.head = newNode;
            return;
        }
        let current = this.head;
        while (current.next) {
            current = current.next;
        }
        current.next = newNode;
    }

    removeNthFromEnd(n) {
        let length = 0;
        let current = this.head;
        while (current) {
            length++;
            current = current.next;
        }
        if (n > length) {
            return;
        }
        if (n === length) {
            this.head = this.head.next;
            return;
        }
        let index = length - n;
        current = this.head;
        for (let i = 0; i < index - 1; i++) {
            current = current.next;
        }
        current.next = current.next.next;
    }

    printList() {
        let current = this.head;
        while (current) {
            process.stdout.write(current.data + " ");
            current = current.next;
        }
        console.log();
    }
}

let list = new LinkedList();
list.append(1);
list.append(2);
list.append(3);
list.append(4);
list.append(5);
console.log("Asl ro'yxat:");
list.printList();
list.removeNthFromEnd(2);
console.log("N=2 oxiridan o'chirilgan ro'yxat:");
list.printList();
